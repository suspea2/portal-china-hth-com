/**
 * 页面辅助工具：提示卡片、关键词徽章、访问说明
 * 不依赖第三方库，纯原生 DOM 操作
 */

(function() {
  'use strict';

  // 配置数据：关键词列表与关联 URL
  const CONFIG = {
    keywords: ['华体会', '体育', '电竞', '娱乐'],
    url: 'https://portal-china-hth.com',
    siteName: '华体会平台'
  };

  // 创建提示卡片
  function createTipCard() {
    const card = document.createElement('div');
    card.className = 'site-tip-card';
    card.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      max-width: 280px;
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.12);
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 14px;
      line-height: 1.5;
      color: #333;
      z-index: 9999;
      transition: opacity 0.3s ease;
    `;

    const title = document.createElement('strong');
    title.textContent = '💡 访问提示';
    title.style.display = 'block';
    title.style.marginBottom = '8px';
    title.style.fontSize = '15px';

    const desc = document.createElement('p');
    desc.style.margin = '0 0 10px 0';
    desc.innerHTML = `欢迎来到 <a href="${CONFIG.url}" target="_blank" rel="noopener noreferrer" style="color:#1a73e8;text-decoration:none;">${CONFIG.siteName}</a>，请使用最新浏览器访问。`;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '× 关闭';
    closeBtn.style.cssText = `
      background: none;
      border: 1px solid #ccc;
      border-radius: 6px;
      padding: 4px 12px;
      cursor: pointer;
      font-size: 13px;
      color: #666;
    `;
    closeBtn.addEventListener('click', function() {
      card.style.opacity = '0';
      setTimeout(() => card.remove(), 300);
    });

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(closeBtn);
    document.body.appendChild(card);
  }

  // 创建关键词徽章容器
  function createBadgeContainer() {
    const container = document.createElement('div');
    container.className = 'keyword-badges';
    container.style.cssText = `
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 20px 0;
      justify-content: center;
    `;

    CONFIG.keywords.forEach(keyword => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = keyword;
      badge.style.cssText = `
        display: inline-block;
        padding: 6px 14px;
        background: #f0f4ff;
        border: 1px solid #d0d8f0;
        border-radius: 20px;
        font-size: 13px;
        color: #2c3e50;
        font-weight: 500;
        letter-spacing: 0.3px;
      `;
      container.appendChild(badge);
    });

    return container;
  }

  // 生成访问说明段落
  function createAccessNotice() {
    const notice = document.createElement('div');
    notice.className = 'access-notice';
    notice.style.cssText = `
      background: #f9fafb;
      border-left: 4px solid #1a73e8;
      padding: 12px 16px;
      margin: 20px 0;
      font-size: 14px;
      color: #444;
      border-radius: 0 8px 8px 0;
    `;

    const link = document.createElement('a');
    link.href = CONFIG.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = CONFIG.url;
    link.style.color = '#1a73e8';
    link.style.textDecoration = 'none';
    link.style.fontWeight = '500';

    notice.innerHTML = '🔒 安全访问：请认准官方地址 ';
    notice.appendChild(link);
    notice.innerHTML += ' ，并注意核对域名。';

    return notice;
  }

  // 统一初始化：将组件插入到页面指定位置或 body
  function init() {
    // 等待 DOM 加载完成
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setup);
    } else {
      setup();
    }
  }

  function setup() {
    // 创建提示卡片（固定位置）
    createTipCard();

    // 查找页面中 id 为 'keyword-area' 的元素作为徽章容器插入点，若不存在则追加到 body
    const target = document.getElementById('keyword-area') || document.body;
    const badgeContainer = createBadgeContainer();
    target.appendChild(badgeContainer);

    // 查找 id 为 'notice-area' 或 body 末尾插入访问说明
    const noticeTarget = document.getElementById('notice-area') || document.body;
    const notice = createAccessNotice();
    noticeTarget.appendChild(notice);
  }

  // 启动
  init();

})();