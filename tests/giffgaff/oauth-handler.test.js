'use strict';

/**
 * Giffgaff OAuthHandler 冒烟测试（回调与 token 交换）
 */

import { oauthHandler } from '../../src/giffgaff/js/modules/oauth-handler.js';
import { stateManager } from '../../src/giffgaff/js/modules/state-manager.js';
import { webcrypto } from 'crypto';

describe('Giffgaff OAuthHandler.startOAuthLogin', () => {
  it('应打开预备页，仅将 state 和 challenge 传给新标签页', async () => {
    const originalCrypto = Object.getOwnPropertyDescriptor(globalThis, 'crypto');
    Object.defineProperty(globalThis, 'crypto', { configurable: true, value: webcrypto });
    const openLink = jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    try {
      const { prepareUrl } = await oauthHandler.startOAuthLogin();
      const page = new URL(prepareUrl, window.location.origin);
      const params = new URLSearchParams(page.hash.slice(1));
      const verifier = stateManager.get('codeVerifier');

      expect(page.pathname).toBe('/giffgaff/oauth-prepare');
      expect(page.search).toBe('');
      expect(Array.from(params.keys())).toEqual(['state', 'code_challenge']);
      expect(params.get('state')).toMatch(/^[A-Za-z0-9_-]{22}$/);
      expect(params.get('code_challenge')).toMatch(/^[A-Za-z0-9_-]{43}$/);
      expect(page.href).not.toContain(verifier);
      expect(JSON.parse(sessionStorage.getItem('gg_pkce_map'))[params.get('state')]).toBe(verifier);
      expect(openLink.mock.contexts[0]).toMatchObject({
        href: page.href,
        target: '_blank',
        rel: 'noopener noreferrer'
      });
    } finally {
      openLink.mockRestore();
      Object.defineProperty(globalThis, 'crypto', originalCrypto);
      sessionStorage.clear();
      stateManager.set('codeVerifier', '');
    }
  });
});

describe('Giffgaff OAuthHandler.processCallback', () => {
  beforeEach(() => {
    stateManager.setState({
      accessToken: '',
      codeVerifier: ''
    });
    global.fetch.mockReset();
  });

  it('缺少 code 应抛错', async () => {
    await expect(
      oauthHandler.processCallback('https://example.com/callback?state=abc')
    ).rejects.toThrow();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('缺少 code verifier 应抛错', async () => {
    await expect(
      oauthHandler.processCallback('https://example.com/callback?code=auth-code&state=s1')
    ).rejects.toThrow();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('应使用 giffgaff:// 回调解析 code 并交换 token', async () => {
    stateManager.set('codeVerifier', 'a'.repeat(43));
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ access_token: 'tok-123' })
    });

    const result = await oauthHandler.processCallback(
      'giffgaff://auth/callback/?code=abc%20123&state=st1'
    );

    expect(result.success).toBe(true);
    expect(result.accessToken).toBe('tok-123');
    expect(stateManager.get('accessToken')).toBe('tok-123');
    expect(global.fetch).toHaveBeenCalledWith(
      '/bff/giffgaff-token-exchange',
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('"code":"abc 123"')
      })
    );
  });

  it('token 交换 HTTP 失败应抛错', async () => {
    stateManager.set('codeVerifier', 'a'.repeat(43));
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 500
    });

    await expect(
      oauthHandler.processCallback('https://example.com/cb?code=x&state=y')
    ).rejects.toThrow();
  });
});
