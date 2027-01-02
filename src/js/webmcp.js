/**
 * WebMCP 支持
 * 通过 document.modelContext.registerTool()（Chrome）向 AI Agent 暴露站点工具，
 * 兼容旧版 Chrome 和 polyfill 的 navigator.modelContext
 * 文档: https://developer.chrome.com/docs/ai/webmcp/updates
 */

(function initWebMCP() {
  // 旧版 Chrome 使用 unregisterTool，还不支持用 signal 撤销注册，保留其批量注册路径。
  const contexts = [document.modelContext, navigator.modelContext];
  const registerContext = contexts.find(ctx => ctx && typeof ctx.registerTool === 'function' &&
    !(typeof ctx.unregisterTool === 'function' && typeof ctx.provideContext === 'function'));
  const modelContext = registerContext || contexts.find(ctx => ctx && typeof ctx.provideContext === 'function');
  if (!modelContext) {
    return;
  }

  const SITE_URL = 'https://esim.cosr.eu.org';

  // 定义暴露给 AI Agent 的工具
  const tools = [
    {
      name: 'giffgaff-esim-manage',
      description: '管理 Giffgaff eSIM：OAuth 认证、MFA 验证、eSIM 激活和 QR 码生成',
      inputSchema: {
        type: 'object',
        properties: {
          action: {
            type: 'string',
            enum: ['auth', 'activate', 'get-qr'],
            description: '要执行的操作：auth=开始认证, activate=激活 eSIM, get-qr=获取 QR 码'
          }
        },
        required: ['action']
      },
      async execute(input) {
        switch (input.action) {
          case 'auth':
            window.location.href = `${SITE_URL}/giffgaff`;
            return { status: 'redirecting', message: '正在跳转到 Giffgaff 认证页面' };
          case 'activate':
            window.location.href = `${SITE_URL}/giffgaff`;
            return { status: 'redirecting', message: '正在跳转到 Giffgaff eSIM 激活页面' };
          case 'get-qr':
            window.location.href = `${SITE_URL}/giffgaff`;
            return { status: 'redirecting', message: '正在跳转到 QR 码生成页面' };
          default:
            return { status: 'error', message: '未知操作' };
        }
      }
    },
    {
      name: 'simyo-esim-manage',
      description: '管理 Simyo eSIM：登录验证、设备更换、eSIM 激活和 QR 码生成',
      inputSchema: {
        type: 'object',
        properties: {
          action: {
            type: 'string',
            enum: ['auth', 'swap-device', 'activate', 'get-qr'],
            description: '要执行的操作：auth=开始登录, swap-device=更换设备, activate=激活 eSIM, get-qr=获取 QR 码'
          }
        },
        required: ['action']
      },
      async execute(input) {
        switch (input.action) {
          case 'auth':
          case 'swap-device':
          case 'activate':
          case 'get-qr':
            window.location.href = `${SITE_URL}/simyo`;
            return { status: 'redirecting', message: '正在跳转到 Simyo 工具页面' };
          default:
            return { status: 'error', message: '未知操作' };
        }
      }
    },
    {
      name: 'check-esim-compatibility',
      description: '检查设备是否支持 eSIM，提示用户在拨号盘输入 *#06# 查看 EID',
      inputSchema: {
        type: 'object',
        properties: {}
      },
      async execute() {
        return {
          status: 'info',
          message: '请在手机拨号盘输入 *#06#，如显示 EID 号码则支持 eSIM',
          compatible_devices: {
            apple: 'iPhone XS/XR 及更新、iPhone SE 2 及更新',
            android: 'Samsung Galaxy S20+、Google Pixel 3+、部分 OnePlus/华为'
          }
        };
      }
    }
  ];

  // 注册 WebMCP 上下文
  try {
    if (registerContext) {
      // registerTool 遇到已注册的同名工具会失败，先注销上一次注册的工具
      if (window.__esimToolsWebMcp) {
        window.__esimToolsWebMcp.abort();
      }
      const controller = new AbortController();
      window.__esimToolsWebMcp = controller;
      const usesLegacyCleanup = typeof registerContext.unregisterTool === 'function';
      // 单独将每个调用的同步异常转换为拒绝，确保 Promise.all 能处理整批结果。
      const registrations = tools.map(async tool => {
        if (!usesLegacyCleanup) {
          return registerContext.registerTool(tool, { signal: controller.signal });
        }
        // 过渡版本的 registerTool 同步返回，仅清理本次成功注册的名称。
        registerContext.registerTool(tool);
        controller.signal.addEventListener('abort', () => {
          try {
            registerContext.unregisterTool(tool.name);
          } catch (err) {
            console.warn('[WebMCP] 注销失败:', err.message);
          }
        }, { once: true });
      });
      Promise.all(registrations).then(() => {
        if (!controller.signal.aborted) {
          console.log('[WebMCP] 工具注册成功');
        }
      }).catch(err => {
        if (controller.signal.aborted) {
          return; // 已被新的注册替换
        }
        controller.abort();
        console.warn('[WebMCP] 注册失败:', err && err.message);
      });
      return;
    }
    modelContext.provideContext({
      name: 'eSIM Tools',
      description: 'Giffgaff 和 Simyo 的 eSIM 管理工具集',
      url: SITE_URL,
      tools
    });
    console.log('[WebMCP] 工具注册成功');
  } catch (err) {
    console.warn('[WebMCP] 注册失败:', err.message);
  }
})();
