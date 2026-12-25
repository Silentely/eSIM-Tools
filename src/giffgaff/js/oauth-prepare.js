import { initI18n } from '../../js/modules/i18n.js';
import { oauthConfig } from './modules/api-config.js';

initI18n();

const prepareParams = new URLSearchParams(window.location.hash.slice(1));
const state = prepareParams.get('state');
const codeChallenge = prepareParams.get('code_challenge');

if (/^[A-Za-z0-9_-]{22}$/.test(state) && /^[A-Za-z0-9_-]{43}$/.test(codeChallenge)) {
    const authorizeUrl = new URL(oauthConfig.authUrl);
    authorizeUrl.search = new URLSearchParams({
        response_type: 'code',
        client_id: oauthConfig.clientId,
        redirect_uri: oauthConfig.redirectUri,
        scope: oauthConfig.scope,
        state,
        code_challenge: codeChallenge,
        code_challenge_method: 'S256'
    });

    document.getElementById('continueAuthorization').href = authorizeUrl.href;
    document.getElementById('authorizationInstructions').hidden = false;
} else {
    document.getElementById('missingAuthorization').hidden = false;
}
