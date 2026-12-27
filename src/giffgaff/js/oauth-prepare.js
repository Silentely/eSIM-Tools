import { initI18n, getCurrentLocale, onLocaleChange } from '../../js/modules/i18n.js';
import { oauthConfig } from './modules/api-config.js';

function syncLocaleText(locale) {
    const isEn = locale === 'en';
    document.title = isEn ? 'Prepare Giffgaff Sign-in' : 'Giffgaff 授权准备';

    const openBtn = document.getElementById('openShotModal');
    if (openBtn) {
        openBtn.setAttribute(
            'aria-label',
            isEn ? 'Enlarge Network panel screenshot' : '点击放大查看网络面板截图示例'
        );
    }

    const closeBtn = document.getElementById('closeShotModal');
    if (closeBtn) {
        closeBtn.setAttribute('aria-label', isEn ? 'Close preview' : '关闭大图');
    }

    const altText = isEn
        ? 'Example Network panel showing the selected callback row and Request URL under Headers > General'
        : '网络面板中选中 callback 请求并在标头常规中复制请求 URL 的示例截图';
    document.querySelectorAll('.prepare-shot-img, .prepare-lightbox-img').forEach((img) => {
        img.setAttribute('alt', altText);
    });
}

initI18n();
syncLocaleText(getCurrentLocale());
onLocaleChange((event) => {
    const nextLocale = event && event.detail && event.detail.locale
        ? event.detail.locale
        : getCurrentLocale();
    syncLocaleText(nextLocale);
});

const platformText = navigator.platform || navigator.userAgent || '';
const userAgentText = navigator.userAgent || '';
const isDesktopMac = /Mac/i.test(platformText) && !/iPhone|iPad|iPod/i.test(userAgentText);
if (isDesktopMac) {
    document.querySelectorAll('.devtools-shortcut').forEach((el) => {
        el.textContent = '⌘⌥I';
    });
}

const openShotBtn = document.getElementById('openShotModal');
const closeShotBtn = document.getElementById('closeShotModal');
const shotLightbox = document.getElementById('shotLightbox');
if (openShotBtn && shotLightbox) {
    openShotBtn.addEventListener('click', () => {
        if (typeof shotLightbox.showModal === 'function') {
            shotLightbox.showModal();
        } else {
            window.open('/src/assets/images/giffgaff-oauth-network.png', '_blank', 'noopener,noreferrer');
        }
    });
    if (closeShotBtn) {
        closeShotBtn.addEventListener('click', () => {
            if (shotLightbox.open) shotLightbox.close();
        });
    }
    shotLightbox.addEventListener('click', (event) => {
        if (event.target === shotLightbox && shotLightbox.open) {
            shotLightbox.close();
        }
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
