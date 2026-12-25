'use strict';

/**
 * 通知消息API
 * 提供系统通知消息的查询接口
 */

const { withAuth } = require('./_shared/middleware');

// 通知消息数据（可以从JSON文件或数据库读取）
const NOTIFICATIONS = [
  {
    id: 'giffgaff-oauth-preparation-page',
    message: 'giffgaff OAuth 登录步骤已更新：在授权预备页先打开 Network，再点「继续授权」。复制完整回调 URL，切回原工具页粘贴并点「处理回调」。',
    type: 'info',
    timestamp: '2026-12-25T12:10:48Z',
    active: true,
    priority: 1
  },
  {
    id: 'fix-simyo-api',
    message: '已更新 Simyo 端点，完善更换流程',
    type: 'success',
    timestamp: '2026-01-13T00:30:00Z',
    active: true,
    priority: 2
  },
  {
    id: 'fix-400-error',
    message: '已修复 OAuth 交换时报错 400 问题，优化了 MFA 验证流程',
    type: 'success',
    timestamp: '2025-11-30T10:00:00Z',
    active: false,
    priority: 1
  },
  {
    id: 'new-feature-oauth',
    message: '新功能:支持OAuth 2.0 PKCE认证流程',
    type: 'info',
    timestamp: '2025-06-20T15:30:00Z',
    active: false,
    priority: 2
  }
];

/**
 * 获取活跃通知
 */
function getActiveNotifications() {
  return NOTIFICATIONS
    .filter(n => n.active)
    .sort((a, b) => a.priority - b.priority);
}

/**
 * 获取最新通知
 */
function getLatestNotification() {
  const active = getActiveNotifications();
  return active.length > 0 ? active[0] : null;
}

/**
 * 主处理函数
 */
exports.handler = withAuth(async (event, context, { auth }) => {
  const { httpMethod, queryStringParameters } = event;

  // 仅支持GET请求
  if (httpMethod !== 'GET') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  const mode = queryStringParameters?.mode || 'all';

  let data;
  switch (mode) {
    case 'latest':
      data = getLatestNotification();
      break;
    case 'all':
    default:
      data = getActiveNotifications();
      break;
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      success: true,
      data,
      timestamp: new Date().toISOString()
    })
  };
}, { requireAuth: false }); // 公开接口，不需要认证
