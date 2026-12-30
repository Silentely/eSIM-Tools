describe('WebMCP context selection', () => {
  const setContext = (target, value) => {
    Object.defineProperty(target, 'modelContext', { value, configurable: true });
  };

  const loadWebMCP = () => {
    jest.isolateModules(() => {
      require('../../src/js/webmcp.js');
    });
  };

  afterEach(() => {
    delete document.modelContext;
    delete navigator.modelContext;
    delete window.__esimToolsWebMcp;
  });

  test('falls back to navigator when document.modelContext has no registration method', () => {
    const registerTool = jest.fn().mockResolvedValue(undefined);
    setContext(document, {});
    setContext(navigator, { registerTool });

    loadWebMCP();

    expect(registerTool).toHaveBeenCalledTimes(3);
  });

  test('prefers document.modelContext when both contexts support registerTool', () => {
    const documentRegister = jest.fn().mockResolvedValue(undefined);
    const navigatorRegister = jest.fn().mockResolvedValue(undefined);
    setContext(document, { registerTool: documentRegister });
    setContext(navigator, { registerTool: navigatorRegister });

    loadWebMCP();

    expect(documentRegister).toHaveBeenCalledTimes(3);
    expect(navigatorRegister).not.toHaveBeenCalled();
  });
});
