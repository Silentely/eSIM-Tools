import Logger from '../../../js/modules/logger.js';

/**
 * OAuth处理模块
 * 负责OAuth 2.0 PKCE认证流程
 */

import { stateManager } from './state-manager.js';
import { generateCodeVerifier, generateCodeChallenge, generateState } from './utils.js';
import { oauthConfig } from './api-config.js';
import { t } from '../../../js/modules/i18n.js';

export class OAuthHandler {
    /**
     * 开始OAuth登录流程
     */
    async startOAuthLogin() {
        try {
            // 生成PKCE参数
            const codeVerifier = generateCodeVerifier();
            const codeChallenge = await generateCodeChallenge(codeVerifier);
            const state = generateState();

            // 保存code verifier
            stateManager.set('codeVerifier', codeVerifier);

            // 临时持久化到sessionStorage
            try {
                const pkceMap = JSON.parse(sessionStorage.getItem('gg_pkce_map') || '{}');
                pkceMap[state] = codeVerifier;
                sessionStorage.setItem('gg_pkce_map', JSON.stringify(pkceMap));
                sessionStorage.setItem('gg_oauth_last_state', state);
            } catch (e) {
                Logger.error(t('giffgaff.oauth.log.savePkceFailed'), e);
            }

            // 预备页只需要授权请求的参数，verifier 留在当前标签页。
            const prepareParams = new URLSearchParams({
                state: state,
                code_challenge: codeChallenge
            });
            const prepareUrl = `/giffgaff/oauth-prepare#${prepareParams}`;

            const link = document.createElement('a');
            link.href = prepareUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            return {
                success: true,
                prepareUrl
            };
        } catch (error) {
            Logger.error(t('giffgaff.oauth.log.prepareFailed'), error);
            throw error;
        }
    }

    /**
     * 处理OAuth回调
     */
    async processCallback(callbackUrl) {
        try {
            // 解析回调URL
            let code, state;

            if (callbackUrl.startsWith('giffgaff://')) {
                const match = callbackUrl.match(/[?&]code=([^&]+)/);
                const stateMatch = callbackUrl.match(/[?&]state=([^&]+)/);
                code = match ? decodeURIComponent(match[1]) : null;
                state = stateMatch ? decodeURIComponent(stateMatch[1]) : null;
            } else {
                const url = new URL(callbackUrl);
                code = url.searchParams.get('code');
                state = url.searchParams.get('state');
            }

            if (!code) {
                throw new Error(t('giffgaff.oauth.errors.missingCode'));
            }

            Logger.log(t('giffgaff.oauth.log.codeFound'), code);
            Logger.log(t('giffgaff.oauth.log.stateFound'), state);

            // 恢复code verifier
            let codeVerifier = stateManager.get('codeVerifier');
            if (!codeVerifier) {
                try {
                    const pkceMap = JSON.parse(sessionStorage.getItem('gg_pkce_map') || '{}');
                    const byState = state && pkceMap[state];
                    if (byState && byState.length >= 43) {
                        codeVerifier = byState;
                    }
                    if (!codeVerifier) {
                        const savedVerifier = sessionStorage.getItem('gg_code_verifier');
                        if (savedVerifier && savedVerifier.length >= 43) {
                            codeVerifier = savedVerifier;
                        }
                    }
                } catch (e) {
                    Logger.error(t('giffgaff.oauth.log.restoreVerifierFailed'), e);
                }
            }

            if (!codeVerifier) {
                throw new Error(t('giffgaff.oauth.errors.missingVerifier'));
            }

            // 交换访问令牌
            const tokenResponse = await fetch(oauthConfig.tokenUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code: code,
                    code_verifier: codeVerifier,
                    client_id: oauthConfig.clientId
                })
            });

            if (!tokenResponse.ok) {
                throw new Error(t('giffgaff.oauth.errors.tokenExchangeFailed', {
                    status: tokenResponse.status
                }));
            }

            const tokenData = await tokenResponse.json();

            // 保存访问令牌
            stateManager.set('accessToken', tokenData.access_token);

            // 清理临时存储
            try {
                const pkceMap = JSON.parse(sessionStorage.getItem('gg_pkce_map') || '{}');
                if (state && pkceMap[state]) {
                    delete pkceMap[state];
                }
                sessionStorage.setItem('gg_pkce_map', JSON.stringify(pkceMap));
            } catch (e) {
                Logger.error(t('giffgaff.oauth.log.cleanupFailed'), e);
            }

            return {
                success: true,
                accessToken: tokenData.access_token
            };
        } catch (error) {
            Logger.error(t('giffgaff.oauth.log.callbackFailed'), error);
            throw error;
        }
    }
}

// 创建单例实例
export const oauthHandler = new OAuthHandler();
