const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

describe('WebMCP registration', () => {
  const toolNames = [
    'giffgaff-esim-manage',
    'simyo-esim-manage',
    'check-esim-compatibility'
  ];

  const setContext = (target, value) => {
    Object.defineProperty(target, 'modelContext', { value, configurable: true });
  };

  const loadWebMCP = () => {
    jest.isolateModules(() => {
      require('../../src/js/webmcp.js');
    });
  };

  const flushRegistration = () => new Promise(resolve => setTimeout(resolve, 0));

  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    window.__esimToolsWebMcp?.abort();
    delete document.modelContext;
    delete navigator.modelContext;
    delete window.__esimToolsWebMcp;
    jest.restoreAllMocks();
  });

  test('falls back to navigator when document.modelContext has no registration method', async () => {
    const registerTool = jest.fn().mockResolvedValue(undefined);
    setContext(document, {});
    setContext(navigator, { registerTool });

    loadWebMCP();
    await flushRegistration();

    expect(registerTool).toHaveBeenCalledTimes(3);
  });

  test('prefers document.modelContext when both contexts support registerTool', async () => {
    const documentRegister = jest.fn().mockResolvedValue(undefined);
    const navigatorRegister = jest.fn().mockResolvedValue(undefined);
    setContext(document, { registerTool: documentRegister });
    setContext(navigator, { registerTool: navigatorRegister });

    loadWebMCP();
    await flushRegistration();

    expect(documentRegister).toHaveBeenCalledTimes(3);
    expect(navigatorRegister).not.toHaveBeenCalled();
  });

  test('preserves bulk registration for a provideContext-only polyfill', () => {
    const provideContext = jest.fn();
    setContext(document, {});
    setContext(navigator, { provideContext });

    loadWebMCP();

    expect(provideContext).toHaveBeenCalledTimes(1);
    expect(provideContext.mock.calls[0][0].tools.map(tool => tool.name)).toEqual(toolNames);
  });

  test('keeps the bulk API on older Chrome versions without signal-based cleanup', () => {
    const provideContext = jest.fn();
    const registerTool = jest.fn();
    setContext(navigator, { provideContext, registerTool, unregisterTool: jest.fn() });

    loadWebMCP();
    loadWebMCP();

    expect(provideContext).toHaveBeenCalledTimes(2);
    expect(registerTool).not.toHaveBeenCalled();
  });

  test('uses unregisterTool when the browser has neither bulk registration nor signal support', async () => {
    const registered = new Set([toolNames[1]]);
    const registerTool = jest.fn(({ name }) => {
      if (registered.has(name)) {
        throw new Error(`Duplicate tool: ${name}`);
      }
      registered.add(name);
    });
    const unregisterTool = jest.fn(name => registered.delete(name));
    setContext(navigator, { registerTool, unregisterTool });

    loadWebMCP();
    await flushRegistration();
    expect([...registered]).toEqual([toolNames[1]]);
    expect(unregisterTool).toHaveBeenCalledTimes(2);
    expect(unregisterTool).not.toHaveBeenCalledWith(toolNames[1]);
    expect(console.warn).toHaveBeenCalledTimes(1);

    registered.clear();
    loadWebMCP();
    loadWebMCP();
    await flushRegistration();
    expect([...registered]).toEqual(toolNames);
    expect(unregisterTool).toHaveBeenCalledTimes(5);
    expect(console.warn).toHaveBeenCalledTimes(1);
  });

  test('replaces a pending registration batch without duplicates or stale success logs', async () => {
    const registered = new Set();
    const completions = [];
    const registerTool = jest.fn(({ name }, { signal }) => {
      if (registered.has(name)) {
        throw new Error(`Duplicate tool: ${name}`);
      }
      registered.add(name);
      signal.addEventListener('abort', () => registered.delete(name));
      return new Promise(resolve => completions.push(resolve));
    });
    setContext(document, { registerTool });

    loadWebMCP();
    expect([...registered]).toEqual(toolNames);
    loadWebMCP();
    expect([...registered]).toEqual(toolNames);
    expect(registerTool).toHaveBeenCalledTimes(6);
    completions.forEach(resolve => resolve());
    await flushRegistration();

    expect(console.log).toHaveBeenCalledTimes(1);
    expect(console.warn).not.toHaveBeenCalled();
  });

  test('rolls back registered tools when the same batch rejects and throws', async () => {
    const cleanup = jest.fn();
    const registerTool = jest.fn()
      .mockImplementationOnce((tool, { signal }) => {
        signal.addEventListener('abort', cleanup);
      })
      .mockRejectedValueOnce(new Error('Registration rejected'))
      .mockImplementationOnce(() => { throw new Error('Invalid tool'); });
    setContext(document, { registerTool });

    loadWebMCP();
    await flushRegistration();

    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(console.warn).toHaveBeenCalledTimes(1);
    expect(console.log).not.toHaveBeenCalled();
  });

  test('exits quietly when modelContext is missing or null', () => {
    setContext(document, null);
    setContext(navigator, undefined);

    expect(() => loadWebMCP()).not.toThrow();
    expect(window.__esimToolsWebMcp).toBeUndefined();
    expect(console.log).not.toHaveBeenCalled();
    expect(console.warn).not.toHaveBeenCalled();
  });

  test('does not use legacy-WebView-incompatible syntax like optional chaining', () => {
    const source = fs.readFileSync(path.resolve(__dirname, '../../src/js/webmcp.js'), 'utf8');
    const ast = babel.parseSync(source, { filename: 'webmcp.js', sourceType: 'script' });
    const found = [];

    babel.traverse(ast, {
      OptionalMemberExpression() {
        found.push('OptionalMemberExpression');
      },
      OptionalCallExpression() {
        found.push('OptionalCallExpression');
      },
      LogicalExpression(nodePath) {
        if (nodePath.node.operator === '??') {
          found.push('NullishCoalescing');
        }
      },
      CatchClause(nodePath) {
        if (!nodePath.node.param) {
          found.push('OptionalCatchBinding');
        }
      }
    });

    expect(found).toEqual([]);
  });
});
