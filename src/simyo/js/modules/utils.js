import { t, tl } from '../../../js/modules/i18n.js';

/**
 * Simyo工具函数模块
 * 提供通用的辅助函数
 */

// 公共剪贴板实现（保持既有导出路径不变，避免调用方脱链）
export { copyToClipboard } from '../../../js/modules/clipboard.js';

/**
 * 验证荷兰手机号格式
 * @param {string} phoneNumber - 手机号
 * @returns {boolean} 是否有效
 */
export function validatePhoneNumber(phoneNumber) {
    return /^06\d{8}$/.test(phoneNumber);
}

/**
 * 验证验证码格式
 * @param {string} code - 验证码
 * @returns {boolean} 是否有效
 */
export function validateVerificationCode(code) {
    return /^\d{6}$/.test(code);
}

/**
 * 显示Toast通知（轻量剪贴板反馈，与共享 NotificationManager 并存）
 * 使用 textContent 渲染消息，避免接口错误文案经 innerHTML 注入
 * @param {string} message - 通知消息
 * @param {string} [type=success] - 类型 success|error（决定图标）
 */
export function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';

    const content = document.createElement('div');
    content.className = 'toast-content';

    const icon = document.createElement('i');
    icon.className = type === 'error' ? 'fas fa-times-circle me-2' : 'fas fa-check-circle me-2';
    icon.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = message == null ? '' : String(message);

    content.appendChild(icon);
    content.appendChild(text);
    toast.appendChild(content);
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

/**
 * 打开帮助对话框
 * 使用 DOM + textContent，避免 i18n 文案经 innerHTML 注入；支持暗色模式与 Esc 关闭
 */
export function openHelp() {
    const existing = document.querySelector('[data-help-overlay="simyo-help"]');
    if (existing) return;

    const triggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const overlay = document.createElement('div');
    overlay.dataset.helpOverlay = 'simyo-help';
    overlay.className = 'simyo-help-overlay';

    const card = document.createElement('div');
    card.className = 'simyo-help-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-labelledby', 'simyoHelpTitle');

    const title = document.createElement('h3');
    title.id = 'simyoHelpTitle';
    title.className = 'simyo-help-title';
    const titleIcon = document.createElement('i');
    titleIcon.className = 'fas fa-question-circle';
    titleIcon.setAttribute('aria-hidden', 'true');
    title.appendChild(titleIcon);
    title.appendChild(document.createTextNode(' ' + t('simyo.help.title')));

    const sections = [
        ['simyo.help.setup.heading', 'simyo.help.setup.content'],
        ['simyo.help.device.heading', 'simyo.help.device.content'],
        ['simyo.help.keep.heading', 'simyo.help.keep.content']
    ];

    card.appendChild(title);
    sections.forEach(([headingKey, contentKey]) => {
        const h5 = document.createElement('h5');
        h5.className = 'simyo-help-heading';
        h5.textContent = t(headingKey);
        const p = document.createElement('p');
        p.className = 'simyo-help-text';
        p.textContent = t(contentKey);
        card.appendChild(h5);
        card.appendChild(p);
    });

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.dataset.action = 'close-help';
    closeBtn.className = 'simyo-help-close';
    closeBtn.textContent = t('simyo.help.close');

    const close = () => {
        document.removeEventListener('keydown', onKeyDown);
        overlay.remove();
        if (triggerEl && typeof triggerEl.focus === 'function' && triggerEl.isConnected) {
            triggerEl.focus();
        }
    };

    const onKeyDown = (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            close();
        }
    };

    closeBtn.addEventListener('click', close);
    card.appendChild(closeBtn);

    overlay.appendChild(card);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) close();
    });
    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(overlay);
    closeBtn.focus();
}

/**
 * 检测环境
 * @returns {boolean} 是否为Netlify环境
 */
export function isNetlifyEnvironment() {
    const hostname = window.location.hostname;
    return hostname === 'esim.cosr.eu.org' ||
           hostname.endsWith('.netlify.app') ||
           hostname === 'yyxx.com' ||
           hostname.endsWith('.yyxx.com');
}

/**
 * 生成LPA字符串
 * @param {string} activationCode - 激活码
 * @returns {string} LPA字符串
 */
export function generateLPA(activationCode) {
    return `LPA:${activationCode}`;
}

/**
 * 格式化手机号显示
 * @param {string} phoneNumber - 手机号
 * @returns {string} 格式化后的手机号
 */
export function formatPhoneNumber(phoneNumber) {
    if (!phoneNumber) return '';
    // 06 1234 5678 格式
    return phoneNumber.replace(/^(\d{2})(\d{4})(\d{4})$/, '$1 $2 $3');
}

/**
 * 延迟函数
 * @param {number} ms - 延迟毫秒数
 */
export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
