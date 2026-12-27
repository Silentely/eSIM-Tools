import { initI18n, getCurrentLocale, onLocaleChange } from '../../js/modules/i18n.js';
import { oauthConfig } from './modules/api-config.js';

function syncDocumentTitle(locale) {
    document.title = locale === 'en' ? 'Prepare Giffgaff Sign-in' : 'Giffgaff 授权准备';
}

initI18n();
syncDocumentTitle(getCurrentLocale());
onLocaleChange((event) => {
    const nextLocale = event && event.detail && event.detail.locale
        ? event.detail.locale
        : getCurrentLocale();
    syncDocumentTitle(nextLocale);
});

const platformText = navigator.platform || navigator.userAgent || '';
const userAgentText = navigator.userAgent || '';
const isDesktopMac = /Mac/i.test(platformText) && !/iPhone|iPad|iPod/i.test(userAgentText);
if (isDesktopMac) {
    document.querySelectorAll('.devtools-shortcut').forEach((el) => {
        el.textContent = '⌘⌥I';
    });
}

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
