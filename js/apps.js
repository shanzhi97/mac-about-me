/**
 * 图标库 + 各 App 窗口内容构建。
 */
window.Icons = {
  // Dock / App 图标（圆角方块风格）
  about: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6db3ff"/><stop offset="1" stop-color="#1a6ee0"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_ab)"/><path d="M14 0h36a14 14 0 0 1 14 14v6H0v-6A14 14 0 0 1 14 0z" fill="#fff" opacity=".18"/><circle cx="32" cy="26" r="9.5" fill="#fff"/><path d="M15 51c1-10 8.5-14.5 17-14.5S48 41 49 51a2 2 0 0 1-2 2.2H17A2 2 0 0 1 15 51z" fill="#fff"/></svg>`,
  notes: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_no" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f2f2f5"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_no)"/><path d="M0 14A14 14 0 0 1 14 0h36a14 14 0 0 1 14 14v6H0z" fill="#ffd23d"/><rect x="0" y="19.5" width="64" height="2" fill="#f0be2e"/><g stroke="#d4d4d9" stroke-width="3" stroke-linecap="round"><line x1="13" y1="32" x2="51" y2="32"/><line x1="13" y1="41" x2="51" y2="41"/><line x1="13" y1="50" x2="38" y2="50"/></g></svg>`,
  chrome: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><radialGradient id="g_cr" cx="32" cy="32" r="30" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#ffffff"/><stop offset="1" stop-color="#e9ebee"/></radialGradient></defs><circle cx="32" cy="32" r="30" fill="url(#g_cr)"/><path d="M32 2a30 30 0 0 1 25.98 15H32a15 15 0 0 0-12.99 7.5z" fill="#ea4335"/><path d="M57.98 17A30 30 0 0 1 49 57L36.5 34.5A15 15 0 0 0 32 17z" fill="#fbbc04"/><path d="M32 62A30 30 0 0 1 6.02 17l12.99 22.5A15 15 0 0 0 32 47z" fill="#34a853"/><circle cx="32" cy="32" r="13.5" fill="#ffffff"/><circle cx="32" cy="32" r="10.5" fill="#4285f4"/></svg>`,
  guestbook: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fe6a4"/><stop offset="1" stop-color="#23af6a"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_gb)"/><path d="M14 0h36a14 14 0 0 1 14 14v6H0v-6A14 14 0 0 1 14 0z" fill="#fff" opacity=".18"/><path d="M16 16h32a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H30l-10 8v-8h-4a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5z" fill="#fff"/><g stroke="#23af6a" stroke-width="2.8" stroke-linecap="round"><line x1="22" y1="24" x2="46" y2="24"/><line x1="22" y1="31" x2="38" y2="31"/></g></svg>`,
  wechat: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_wc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ed94b"/><stop offset="1" stop-color="#12b806"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_wc)"/><path d="M14 0h36a14 14 0 0 1 14 14v6H0v-6A14 14 0 0 1 14 0z" fill="#fff" opacity=".16"/><path d="M25 15c-9.4 0-17 6.3-17 14 0 4.4 2.8 8.3 7.2 10.9L13.6 46l6.6-3.5a21 21 0 0 0 4.8.6h1.2A13 13 0 0 1 26 39c0-8 7.7-13.8 16.8-13.8h1.5C42.6 19.2 34.6 15 25 15z" fill="#fff"/><circle cx="19.5" cy="26" r="2.3" fill="#12b806"/><circle cx="30.5" cy="26" r="2.3" fill="#12b806"/><path d="M58 39.5C58 33 51.7 28 44 28S30 33 30 39.5 36.3 51 44 51a17 17 0 0 0 4.4-.6L54 53l-1.4-4.3c3.4-2.3 5.4-5.5 5.4-9.2z" fill="#fff"/><circle cx="39.5" cy="37.5" r="1.9" fill="#12b806"/><circle cx="48.5" cy="37.5" r="1.9" fill="#12b806"/></svg>`,
  procrastination: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb26b"/><stop offset="1" stop-color="#f96f43"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_pr)"/><path d="M14 0h36a14 14 0 0 1 14 14v6H0v-6A14 14 0 0 1 14 0z" fill="#fff" opacity=".18"/><circle cx="32" cy="33" r="17" fill="none" stroke="#fff" stroke-width="3.6"/><path d="M32 22v11.5l7.5 4.5" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  mbti: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7928ca"/><stop offset="1" stop-color="#ff0080"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_mb)"/><path d="M14 0h36a14 14 0 0 1 14 14v6H0v-6A14 14 0 0 1 14 0z" fill="#fff" opacity=".15"/><text x="32" y="30" fill="#ffd700" font-size="11" font-weight="800" text-anchor="middle" font-family="SF Mono,monospace">MBTI</text><text x="32" y="48" fill="#fff" font-size="18" text-anchor="middle">&#9733;</text></svg>`,
  trash: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfbfd"/><stop offset="1" stop-color="#e4e4ea"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_tr)"/><path d="M14 0h36a14 14 0 0 1 14 14v6H0v-6A14 14 0 0 1 14 0z" fill="#fff" opacity=".5"/><path d="M20 23h24l-2.2 27.5A4 4 0 0 1 37.8 54H26.2a4 4 0 0 1-4-3.5z" fill="none" stroke="#8b8b93" stroke-width="3" stroke-linejoin="round"/><path d="M15 22h34" stroke="#8b8b93" stroke-width="3" stroke-linecap="round"/><path d="M26 22v-3.5A3.5 3.5 0 0 1 29.5 15h5a3.5 3.5 0 0 1 3.5 3.5V22" fill="none" stroke="#8b8b93" stroke-width="3" stroke-linejoin="round"/><g stroke="#8b8b93" stroke-width="3" stroke-linecap="round"><line x1="28.6" y1="30" x2="29" y2="47"/><line x1="35.4" y1="30" x2="35" y2="47"/></g></svg>`,
  finder: `<svg class="dock-ic" viewBox="0 0 64 64"><defs><linearGradient id="g_fi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa8ff"/><stop offset="1" stop-color="#1f7ae6"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#g_fi)"/><path d="M14 0h36a14 14 0 0 1 14 14v6H0v-6A14 14 0 0 1 14 0z" fill="#fff" opacity=".18"/><path d="M32 6v40" stroke="#fff" stroke-width="2" opacity=".45"/><path d="M22 24c0-4.5 8-4.5 8 0 0 4-2 8-2 12" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M42 24c0-4.5-8-4.5-8 0" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M23 43c5 4.5 13 4.5 18 0" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>`,

  // 文件/文件夹图标（桌面 & 访达）
  folder: `<svg viewBox="0 0 64 64" width="52" height="52"><path d="M6 18a4 4 0 0 1 4-4h14l6 6h24a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#6fb6ff"/><path d="M6 24h52v22a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#4a9bf0"/></svg>`,
  md: `<svg viewBox="0 0 52 64" width="46" height="52"><path d="M8 4h28l12 12v44a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#fff" stroke="#c9c9cf" stroke-width="1.5"/><path d="M36 4v12h12z" fill="#e2e2e7"/><rect x="10" y="34" width="32" height="20" rx="3" fill="#2b579a"/><path d="M14 50V38l5 6 5-6v12M30 38v9m0 0l-3-3m3 3l3-3" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pdf: `<svg viewBox="0 0 52 64" width="40" height="48"><path d="M8 4h28l12 12v44a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#fff" stroke="#c9c9cf" stroke-width="1.5"/><path d="M36 4v12h12z" fill="#e2e2e7"/><rect x="8" y="40" width="36" height="16" rx="3" fill="#e0483d"/><text x="26" y="52" fill="#fff" font-size="11" font-family="sans-serif" font-weight="700" text-anchor="middle">PDF</text></svg>`,
  txt: `<svg viewBox="0 0 52 64" width="40" height="48"><path d="M8 4h28l12 12v44a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#fff" stroke="#c9c9cf" stroke-width="1.5"/><path d="M36 4v12h12z" fill="#e2e2e7"/><path d="M14 30h24M14 38h24M14 46h16" stroke="#9a9aa0" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  docx: `<svg viewBox="0 0 52 64" width="24" height="28"><path d="M8 2h28l12 12v46a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z" fill="#fff" stroke="#c9c9cf" stroke-width="1.5"/><rect x="6" y="38" width="34" height="16" rx="2" fill="#2b579a"/><text x="23" y="50" fill="#fff" font-size="9" font-family="sans-serif" font-weight="700" text-anchor="middle">W</text></svg>`,
  xlsx: `<svg viewBox="0 0 52 64" width="24" height="28"><path d="M8 2h28l12 12v46a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z" fill="#fff" stroke="#c9c9cf" stroke-width="1.5"/><rect x="6" y="38" width="34" height="16" rx="2" fill="#217346"/><text x="23" y="50" fill="#fff" font-size="9" font-family="sans-serif" font-weight="700" text-anchor="middle">X</text></svg>`,
  plist: `<svg viewBox="0 0 52 64" width="24" height="28"><path d="M8 2h28l12 12v46a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z" fill="#fff" stroke="#c9c9cf" stroke-width="1.5"/><path d="M14 30l-6 6 6 6M38 30l6 6-6 6M30 26l-8 20" stroke="#888" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

function fileIconFor(name) {
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (Icons[ext]) return Icons[ext];
  if (ext === 'docx' || ext === 'doc') return Icons.docx;
  if (ext === 'xlsx' || ext === 'xls') return Icons.xlsx;
  return Icons.txt;
}

// macOS「种类」列文案（按扩展名映射）
function fileKind(name, isFolder) {
  if (isFolder) return '文件夹';
  const ext = (name.split('.').pop() || '').toLowerCase();
  switch (ext) {
    case 'pdf': return 'PDF 文稿';
    case 'txt': return '纯文本文稿';
    case 'md': return '文稿';
    case 'doc':
    case 'docx': return 'Microsoft Word 文稿';
    case 'xls':
    case 'xlsx': return 'Microsoft Excel 工作簿';
    case 'plist': return '属性列表';
    default: return '文稿';
  }
}

// 文件列表统一修改日期
const FILE_MTIME = '2026年8月2日 00:37';

// 按 macOS Finder 习惯（十进制）格式化文件大小
function formatSize(bytes) {
  if (bytes == null) return '--';
  if (bytes < 1000) return bytes + ' 字节';
  if (bytes < 1000 * 1000) return Math.round(bytes / 1000) + ' KB';
  return (bytes / 1000 / 1000).toFixed(1) + ' MB';
}

/** 带占位回退的图片 */
function imgWithFallback(base, phText, cls) {
  const wrap = document.createElement('div');
  wrap.style.display = 'contents';
  const img = document.createElement('img');
  img.className = cls || 'edu-img';
  img.alt = phText || '';
  const exts = ['.png', '.jpg', '.jpeg', '.webp', '.gif'];
  let i = 0;
  img.onerror = () => {
    i += 1;
    if (i < exts.length) img.src = base + exts[i];
    else {
      const ph = document.createElement('div');
      ph.className = 'img-placeholder';
      ph.textContent = phText || '图片待补充';
      img.replaceWith(ph);
    }
  };
  img.src = base + exts[0];
  return img;
}

window.Apps = (function () {
  const C = () => window.OS_CONFIG;

  function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function inline(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }

  // 极简 markdown 渲染：h1-h3 / 引用 / 有序无序列表 / 待办 / 表格 / 分隔线 / 加粗
  function renderMd(md) {
    const lines = md.split('\n');
    let html = '', list = null;
    const closeList = () => { if (list) { html += `</${list}>`; list = null; } };
    const openList = (t) => { if (list !== t) { closeList(); html += `<${t}>`; list = t; } };
    const isSep = (r) => r.every((c) => /^:?-{2,}:?$/.test(c));

    for (let i = 0; i < lines.length; i += 1) {
      const ln = lines[i];
      if (/^```/.test(ln)) {
        closeList();
        i += 1;
        let code = '';
        while (i < lines.length && !/^```/.test(lines[i])) { code += lines[i] + '\n'; i += 1; }
        html += `<pre class="md-code">${esc(code.replace(/\n$/, ''))}</pre>`;
        continue;
      }
      if (/^\|/.test(ln)) {
        const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) {
          rows.push(lines[i].replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim()));
          i += 1;
        }
        i -= 1;
        closeList();
        const head = rows[0];
        const body = rows.slice(1).filter((r) => !isSep(r));
        html += '<table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>'
          + body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('')
          + '</tbody></table>';
        continue;
      }
      if (/^###\s/.test(ln)) { closeList(); html += `<h3>${inline(ln.slice(4))}</h3>`; }
      else if (/^##\s/.test(ln)) { closeList(); html += `<h2>${inline(ln.slice(3))}</h2>`; }
      else if (/^#\s/.test(ln)) { closeList(); html += `<h1>${inline(ln.slice(2))}</h1>`; }
      else if (/^-{3,}\s*$/.test(ln)) { closeList(); html += '<hr/>'; }
      else if (/^>\s/.test(ln)) { closeList(); html += `<blockquote>${inline(ln.slice(2))}</blockquote>`; }
      else if (/^\s*-\s\[[ x]\]\s/i.test(ln)) {
        openList('ul');
        const done = /\[x\]/i.test(ln);
        html += `<li>${done ? '☑' : '☐'} ${inline(ln.replace(/^\s*-\s\[[ x]\]\s/i, ''))}</li>`;
      }
      else if (/^\s*-\s/.test(ln)) { openList('ul'); html += `<li>${inline(ln.replace(/^\s*-\s/, ''))}</li>`; }
      else if (/^\s*\d+\.\s/.test(ln)) { openList('ol'); html += `<li>${inline(ln.replace(/^\s*\d+\.\s/, ''))}</li>`; }
      else if (ln.trim() === '') { closeList(); }
      else { closeList(); html += `<p>${inline(ln)}</p>`; }
    }
    closeList();
    return html;
  }

  // ===== 关于我：多窗口 =====
  // 内容驱动的尺寸 + 艺术化散落布局
  // fx/fy：窗口左上角占「可用区域」的比例（0~1）；rot：轻微旋转角度，营造随手摆放的手感
  const ABOUT_LAYOUT = {
    contact: { w: 396, h: 384, fx: 0.0,  fy: 0.02, rot: 1.6 },
    edu:     { w: 336, h: 216, fx: 1.0,  fy: 0.0,  rot: 2.1 },
    rocky:   { w: 466, h: 430, fx: 0.28, fy: 0.34, rot: -1.4 },
    work:    { w: 392, h: 300, fx: 0.99, fy: 0.74, rot: -2.4 },
    process: { w: 368, h: 322, fx: 0.02, fy: 0.98, rot: 2.6 },
    mbti:    { w: 420, h: 370, fx: 0.75, fy: 0.12, rot: 0 },
  };
  const ABOUT_FALLBACK = { w: 360, h: 300, fx: 0.4, fy: 0.4, rot: 0 };

  // 把正文里配置的若干片段渲染成可点击链接，其余保持纯文本（保留空行/换行）
  function buildLinkedText(text, links) {
    const frag = document.createDocumentFragment();
    let rest = text;
    while (rest.length) {
      let best = null;
      links.forEach((lk) => {
        const idx = rest.indexOf(lk.text);
        if (idx !== -1 && (!best || idx < best.idx)) best = { idx, lk };
      });
      if (!best) { frag.appendChild(document.createTextNode(rest)); break; }
      if (best.idx > 0) frag.appendChild(document.createTextNode(rest.slice(0, best.idx)));
      const a = document.createElement('a');
      a.href = best.lk.url; a.target = '_blank'; a.rel = 'noopener';
      a.className = 'win-link';
      a.textContent = best.lk.text;
      frag.appendChild(a);
      rest = rest.slice(best.idx + best.lk.text.length);
    }
    return frag;
  }

  function openAbout() {
    const wins = C().aboutWindows;
    const vw = window.innerWidth, vh = window.innerHeight;
    const small = vw < 1024;
    // 真实测量顶栏与 dock，避免写死值在移动端与实际布局脱节导致窗口被裁
    const menuBarEl = document.getElementById('menu-bar');
    const dockWrapEl = document.querySelector('.dock-wrap');
    const menuBarH = menuBarEl ? Math.round(menuBarEl.getBoundingClientRect().height) : 34;
    const dockTop = dockWrapEl ? Math.round(dockWrapEl.getBoundingClientRect().top) : (vh - 120);
    const availH = Math.max(160, dockTop - menuBarH);
    // 旋转 ±1.4°~2.6° 会让窗口一角略微外扩，留一点余量兜住
    const marginX = small ? 6 : 0;
    const marginY = small ? 6 : 0;
    // 移动端：把所有关于我窗口等比缩小，让它们仍能散落堆叠（大大小小）而不是竖排平铺
    const MAX_ABOUT_W = 466; // 最宽的关于我窗口（rocky）
    const scale = small ? Math.min(1, (vw * 0.72) / MAX_ABOUT_W) : 1;

    wins.forEach((cfg) => {
      const L = ABOUT_LAYOUT[cfg.id] || ABOUT_FALLBACK;
      let w = Math.round(L.w * scale);
      let h = Math.round(L.h * scale);
      // MBTI 窗口内容较高，等比缩小后宽度变窄导致内容换行、被裁切；
      // 移动端给它更充足的高度，保证答题/结果页都能完整呈现
      if (small && cfg.id === 'mbti') {
        h = Math.min(availH - 8, 440);
      }
      // 收敛窗口尺寸：绝不超过可用宽/高，超出的部分交给 .win-body 内部滚动
      w = Math.min(w, vw - marginX * 2);
      h = Math.min(h, availH - marginY * 2);
      const availX = Math.max(0, vw - w - marginX * 2);
      const availY = Math.max(0, availH - h - marginY * 2);
      let x = Math.round(marginX + availX * L.fx);
      let y = Math.round(menuBarH + marginY + availY * L.fy);
      // 二次 clamp 兜底，保证旋转前的外框完全落在 [menuBarH, dockTop] 区间
      x = Math.max(marginX, Math.min(x, vw - w - marginX));
      y = Math.max(menuBarH + marginY, Math.min(y, dockTop - h - marginY));

      const body = document.createElement('div');
      if (cfg.render === 'process') body.appendChild(buildProcess(cfg));
      else if (cfg.render === 'mbti') body.appendChild(buildMbtiGame());
      else if (cfg.render === 'edu') {
        body.className = 'pad';
        body.appendChild(imgWithFallback(cfg.image, '教育照片'));
        const p = document.createElement('div'); p.className = 'win-text'; p.textContent = cfg.body; body.appendChild(p);
      } else {
        body.className = 'pad';
        const p = document.createElement('div'); p.className = 'win-text';
        if (cfg.links && cfg.links.length) p.appendChild(buildLinkedText(cfg.body, cfg.links));
        else p.textContent = cfg.body;
        body.appendChild(p);
      }
      const el = WM.open({
        id: 'about-' + cfg.id, allowMulti: false, appName: '关于我',
        title: cfg.title, width: w, height: h, x, y,
        onlyClose: true, className: 'about-win' + (cfg.id === 'mbti' ? ' mbti-win' : ''),
        bodyEl: body, dockId: 'about',
        onClose: checkAboutAllClosed,
      });
      // 轻微旋转，营造随手散落堆叠的手感（移动端同样应用）；开机动画结束后再应用，避免与缩放动画冲突
      if (el && L.rot) {
        setTimeout(() => { el.style.transform = `rotate(${L.rot}deg)`; }, 300);
      }
    });
    Dock.setRunning('about', true);
    // 打开关于我时，一并打开备忘录（仅通关后）与小红书图窗
    if (window.__mbtiCleared) openNotes();
    openXhsImage();
  }

  // ===== MBTI 赌局小游戏 =====
  function buildMbtiGame() {
    const cfg = C().mbtiGame;
    const wrap = document.createElement('div');
    wrap.className = 'mbti-game';
    let coins = cfg.startCoins;
    let round = 0;
    let results = []; // stores correct letter per round

    function render() {
      wrap.innerHTML = '';
      if (coins <= 0) { renderResult(); return; }
      if (round >= 4) { renderResult(); return; }
      renderRound();
    }

    function renderRound() {
      const dim = cfg.dimensions[round];
      const header = document.createElement('div');
      header.className = 'mbti-header';
      header.innerHTML = `<div class="mbti-coins"><span class="mbti-coin-icon">&#9733;</span> <span class="mbti-coin-val">${coins}</span></div>`;
      wrap.appendChild(header);

      const title = document.createElement('div');
      title.className = 'mbti-round-title';
      title.textContent = `Round ${round + 1}/4`;
      wrap.appendChild(title);

      const dimLabel = document.createElement('div');
      dimLabel.className = 'mbti-dim-label';
      dimLabel.textContent = dim.label;
      wrap.appendChild(dimLabel);

      // 槽位：已猜对的显示字母，当前及未来的显示?
      const slots = document.createElement('div');
      slots.className = 'mbti-slots';
      for (let i = 0; i < 4; i++) {
        const slot = document.createElement('span');
        slot.className = 'mbti-slot';
        if (i < round) { slot.classList.add('filled'); slot.textContent = results[i]; }
        else if (i === round) { slot.classList.add('active'); slot.textContent = '?'; }
        else { slot.textContent = '?'; }
        slots.appendChild(slot);
      }
      wrap.appendChild(slots);

      const btns = document.createElement('div');
      btns.className = 'mbti-btns';
      dim.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'mbti-bet-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => handleBet(opt.charAt(0)));
        btns.appendChild(btn);
      });
      wrap.appendChild(btns);
    }

    function handleBet(choice) {
      const correct = cfg.answer[round];
      const won = choice === correct;

      if (won) {
        coins += cfg.bet;
        results[round] = correct;
        round++;
        wrap.innerHTML = '';
        const reveal = document.createElement('div');
        reveal.className = 'mbti-reveal win';
        reveal.innerHTML = `<div class="mbti-reveal-icon">&#10004;</div><div class="mbti-reveal-text">+${cfg.bet}</div>`;
        wrap.appendChild(reveal);
        setTimeout(() => render(), 800);
      } else {
        coins -= (cfg.betLose || cfg.bet);
        wrap.innerHTML = '';
        const reveal = document.createElement('div');
        reveal.className = 'mbti-reveal lose';
        reveal.innerHTML = `<div class="mbti-reveal-icon">&#10008;</div><div class="mbti-reveal-text">-${cfg.betLose || cfg.bet}</div><div class="mbti-reveal-answer">再试一次</div>`;
        wrap.appendChild(reveal);
        setTimeout(() => render(), 800);
      }
    }

    function renderResult() {
      const header = document.createElement('div');
      header.className = 'mbti-header';
      header.innerHTML = `<div class="mbti-coins"><span class="mbti-coin-icon">&#9733;</span> <span class="mbti-coin-val">${coins}</span></div>`;
      wrap.appendChild(header);

      const resultTitle = document.createElement('div');
      resultTitle.className = 'mbti-result-title';
      resultTitle.textContent = coins <= 0 ? 'GAME OVER' : 'JACKPOT!';
      wrap.appendChild(resultTitle);

      // 只有全部猜对（4轮完成）才展示答案 + 彩蛋
      if (round >= 4) {
        window.__mbtiCleared = true;
        const answer = document.createElement('div');
        answer.className = 'mbti-final-answer';
        answer.textContent = cfg.answer.join('');
        wrap.appendChild(answer);

        // Jackpot 金币粒子动画
        for (let i = 0; i < 20; i++) {
          const coin = document.createElement('span');
          coin.className = 'mbti-confetti';
          coin.textContent = '★';
          coin.style.left = Math.random() * 100 + '%';
          coin.style.animationDelay = (Math.random() * 0.6) + 's';
          coin.style.animationDuration = (1 + Math.random() * 1.2) + 's';
          wrap.appendChild(coin);
        }
      }

      const msg = document.createElement('div');
      msg.className = 'mbti-msg';
      const keys = Object.keys(cfg.results).map(Number).sort((a, b) => b - a);
      let txt = cfg.results[0];
      for (const k of keys) { if (coins >= k) { txt = cfg.results[k]; break; } }
      if (round >= 4) txt += '\n🔓 备忘录已解锁';
      msg.textContent = txt;
      wrap.appendChild(msg);

      const restart = document.createElement('button');
      restart.className = 'mbti-restart-btn';
      restart.textContent = '再来一局';
      restart.addEventListener('click', () => {
        coins = cfg.startCoins;
        round = 0;
        results = [];
        render();
      });
      wrap.appendChild(restart);
    }

    render();
    return wrap;
  }

  // 小红书图片窗口（随「关于我」一起打开）
  function openXhsImage() {
    const cfg = C().xhsImage;
    if (!cfg) return;
    const body = document.createElement('div');
    body.className = 'xhs-win';
    const img = imgWithFallback(cfg.image, '小红书', 'xhs-img');
    body.appendChild(img);
    if (cfg.url) {
      body.style.cursor = 'pointer';
      body.title = '点击打开：' + (cfg.title || '小红书');
      body.addEventListener('click', () => window.open(cfg.url, '_blank', 'noopener'));
    }
    // 移动端等比缩小，保持与「关于我」窗口一致的散落＋可拖拽手感
    const baseW = cfg.w || 300, baseH = cfg.h || 380;
    const scale = window.innerWidth < 1024 ? Math.min(1, (window.innerWidth * 0.6) / baseW) : 1;
    WM.open({
      id: 'xhs-image', allowMulti: false, appName: '预览',
      title: cfg.title || '小红书',
      width: Math.round(baseW * scale), height: Math.round(baseH * scale),
      bodyEl: body, onlyClose: true, className: 'xhs-window',
    });
  }

  function buildProcess(cfg) {
    const wrap = document.createElement('div');
    wrap.style.height = '100%';
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    let selected = null;
    let procs = cfg.processes.map((p) => ({ ...p }));

    function render() {
      wrap.innerHTML = '';
      const tbl = document.createElement('table');
      tbl.className = 'proc-list';
      tbl.innerHTML = `<thead><tr><th>进程名称</th><th style="text-align:right">CPU</th></tr></thead>`;
      const tb = document.createElement('tbody');
      procs.forEach((p, i) => {
        const tr = document.createElement('tr');
        if (p.unresponsive) tr.className = 'unresp';
        if (selected === i) tr.classList.add('sel');
        tr.innerHTML = `<td>${esc(p.name)}</td><td class="cpu">${p.cpu}%</td>`;
        tr.addEventListener('click', () => { selected = i; render(); });
        tb.appendChild(tr);
      });
      tbl.appendChild(tb);
      const scroll = document.createElement('div');
      scroll.style.flex = '1'; scroll.style.overflow = 'auto';
      scroll.appendChild(tbl);
      wrap.appendChild(scroll);

      const footer = document.createElement('div');
      footer.className = 'proc-footer';
      const btn = document.createElement('button');
      btn.className = 'btn';
      btn.textContent = '强制退出';
      btn.disabled = selected === null;
      btn.addEventListener('click', () => {
        if (selected === null) return;
        procs.splice(selected, 1);
        selected = null;
        render();
      });
      footer.appendChild(btn);
      wrap.appendChild(footer);
    }
    render();
    return wrap;
  }

  function checkAboutAllClosed() {
    const anyOpen = C().aboutWindows.some((c) => WM.isOpen('about-' + c.id));
    if (!anyOpen) {
      Dock.setRunning('about', false);
    }
  }

  // ===== 备忘录 =====
  function openNotes() {
    if (!window.__mbtiCleared) {
      WM.alert('备忘录已锁定', '在 MBTI 赌局通关后解锁', '🔒');
      return;
    }
    const notes = C().notes;
    const app = document.createElement('div');
    app.className = 'notes-app';
    const side = document.createElement('div');
    side.className = 'notes-side';
    side.innerHTML = `<div class="notes-side-title">备忘录</div>`;
    const main = document.createElement('div');
    main.className = 'notes-main';

    function selectNote(i) {
      side.querySelectorAll('.note-item').forEach((n, j) => n.classList.toggle('active', i === j));
      main.innerHTML = notes[i].html;
    }
    notes.forEach((n, i) => {
      const item = document.createElement('div');
      item.className = 'note-item';
      const preview = n.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 22);
      item.innerHTML = `<div class="n-t">${esc(n.title)}</div><div class="n-p">${esc(preview)}</div>`;
      item.addEventListener('click', () => selectNote(i));
      side.appendChild(item);
    });
    app.appendChild(side); app.appendChild(main);
    // 位置：在居中基础上稍向右下方偏移
    const nw = 780, nh = 560;
    const nx = Math.round(Math.max(20, (window.innerWidth - nw) / 2 + 230));
    const ny = Math.round(Math.max(46, (window.innerHeight - nh) / 2 + 150));
    WM.open({ id: 'notes', appName: '备忘录', title: '备忘录', width: nw, height: nh, x: nx, y: ny, bodyEl: app, dockId: 'notes', className: 'notes-window' });
    selectNote(0);
    Dock.setRunning('notes', true);
  }

  // ===== 谷歌浏览器 =====
  function openChrome() {
    const tabs = C().chromeTabs;
    const home = C().chromeHome || {};
    const app = document.createElement('div');
    app.className = 'chrome-app';

    // 顶部标签条（装饰性，仅一个当前标签页）
    const tabbar = document.createElement('div');
    tabbar.className = 'chrome-tabbar';
    tabbar.innerHTML = `
      <div class="chrome-tab active"><span class="fav"></span><span>新标签页</span></div>
      <span class="chrome-newtab">+</span>`;
    app.appendChild(tabbar);

    // 地址栏
    const toolbar = document.createElement('div');
    toolbar.className = 'chrome-toolbar';
    toolbar.innerHTML = `
      <div class="chrome-nav"><span>‹</span><span>›</span><span>⟳</span></div>
      <div class="chrome-omni">🔒 ${esc(home.url || 'www.google.com')}</div>`;
    app.appendChild(toolbar);

    // 书签栏
    const marks = document.createElement('div');
    marks.className = 'chrome-marks';
    tabs.forEach((t) => {
      const bm = document.createElement('a');
      bm.className = 'chrome-mark';
      bm.href = t.url;
      bm.target = '_blank';
      bm.rel = 'noopener noreferrer';
      bm.innerHTML = `<span class="bm-ico"></span><span class="bm-t">${esc(t.title)}</span>`;
      bm.title = '点击跳转：' + t.title;
      marks.appendChild(bm);
    });
    app.appendChild(marks);

    // 原生 Google 新标签页（深色）
    const homeWrap = document.createElement('div');
    homeWrap.className = 'chrome-home';
    homeWrap.innerHTML = `
      <div class="g-logo">
        <span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span>
      </div>
      <div class="g-search">
        <span class="g-plus">+</span>
        <span class="g-ph">询问 Google</span>
        <span class="g-icons"><span class="g-mic">🎤</span><span class="g-lens">📷</span><span class="g-ai">AI 模式</span></span>
      </div>
      <div class="g-shortcut">
        <div class="g-shortcut-add">+</div>
        <div class="g-shortcut-label">添加快捷方式</div>
      </div>`;
    app.appendChild(homeWrap);

    WM.open({
      id: 'chrome', appName: '谷歌浏览器', title: '新标签页 - Google Chrome',
      width: 1120, height: 720, bodyEl: app, dockId: 'chrome',
      onClose: () => Dock.setRunning('chrome', false),
    });
    Dock.setRunning('chrome', true);
  }

  // ===== 留言簿 =====
  function openGuestbook() {
    const gb = C().guestbook;
    const app = document.createElement('div');
    app.className = 'gb-app';
    const left = document.createElement('div');
    left.className = 'gb-left';
    left.appendChild(imgWithFallback(gb.image, '', 'gb-cover'));
    // 用占位样式撑满
    const cover = left.querySelector('img');
    cover.style.width = '100%'; cover.style.height = '100%'; cover.style.objectFit = 'cover';

    const right = document.createElement('div');
    right.className = 'gb-right';
    right.innerHTML = `
      <div class="gb-title">${esc(gb.title)}</div>
      <div class="gb-field"><label>留言</label><textarea rows="4" placeholder="写点什么吧~" id="gb-msg"></textarea></div>
      <div class="gb-field"><label>你的名字</label><input type="text" placeholder="怎么称呼你" id="gb-name"/></div>
      <div class="gb-actions">
        <button class="btn" id="gb-cancel">取消</button>
        <button class="btn btn-primary" id="gb-send">发送</button>
      </div>`;
    app.appendChild(left); app.appendChild(right);

    WM.open({ id: 'guestbook', appName: '留言簿', title: '留言簿', width: 700, height: 460, bodyEl: app, dockId: 'guestbook', className: 'gb-window',
      onClose: () => Dock.setRunning('guestbook', false) });
    Dock.setRunning('guestbook', true);

    right.querySelector('#gb-cancel').addEventListener('click', () => WM.close('guestbook'));
    right.querySelector('#gb-send').addEventListener('click', () => {
      const msg = right.querySelector('#gb-msg').value.trim();
      const name = right.querySelector('#gb-name').value.trim();
      if (!msg) { WM.alert('提示', '留言不能为空哦~', '✍️'); return; }

      // 未配置 Web3Forms key 时，回退到打开邮件的旧方式
      if (!gb.accessKey || gb.accessKey === 'YOUR_ACCESS_KEY_HERE') {
        const subject = encodeURIComponent(`来自${name || '匿名访客'}的留言 · 山之的空间`);
        const body = encodeURIComponent(`留言：${msg}\n\n姓名：${name || '匿名访客'}`);
        window.location.href = `mailto:${gb.email}?subject=${subject}&body=${body}`;
        WM.close('guestbook');
        WM.alert('已为你打开邮件', `留言将发送至 ${gb.email}`, '📮');
        return;
      }

      // 立即给出成功反馈，请求异步发出，不阻塞 UI
      right.querySelector('#gb-msg').value = '';
      right.querySelector('#gb-name').value = '';
      WM.close('guestbook');
      WM.alert('发送成功', '你的留言已经收到啦，谢谢来踩~ 🌿', '✅');

      const payload = JSON.stringify({
        access_key: gb.accessKey,
        subject: `来自${name || '匿名访客'}的留言 · 山之的空间`,
        from_name: name || '匿名访客',
        留言: msg,
        姓名: name || '匿名访客',
      });
      // 优先用 sendBeacon，页面/窗口关闭也不会中断；不支持则退回 fetch keepalive
      const url = 'https://api.web3forms.com/submit';
      let sent = false;
      if (navigator.sendBeacon) {
        try {
          sent = navigator.sendBeacon(url, new Blob([payload], { type: 'application/json' }));
        } catch (_) { sent = false; }
      }
      if (!sent) {
        fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    });
  }

  // ===== 微信 =====
  function openWechat() {
    const wc = C().wechat;
    const app = document.createElement('div');
    app.className = 'wechat-app';
    app.innerHTML = `<div class="wechat-logo">微信 WeChat</div>`;
    const qr = document.createElement('div');
    qr.className = 'wechat-qr';
    qr.appendChild(imgWithFallback(wc.qr, '二维码待补充', 'wc-qr-img'));
    const qimg = qr.querySelector('img');
    if (qimg) { qimg.style.width = '100%'; qimg.style.height = '100%'; qimg.style.objectFit = 'contain'; }
    app.appendChild(qr);
    const tip = document.createElement('div');
    tip.className = 'wechat-tip'; tip.textContent = wc.text;
    app.appendChild(tip);
    const sub = document.createElement('div');
    sub.className = 'wechat-sub'; sub.textContent = '打开微信，扫一扫';
    app.appendChild(sub);
    WM.open({ id: 'wechat', appName: '微信', title: '微信', width: 340, height: 420, bodyEl: app, dockId: 'wechat', className: 'wechat-window',
      onClose: () => Dock.setRunning('wechat', false) });
    Dock.setRunning('wechat', true);
  }

  // ===== 拖延症（未响应报错） =====
  function openErrorApp() {
    WM.alert('“拖延症.app”未响应', '应用程序“拖延症.app（未响应）”意外退出，稍后再试也许…还是打不开。', '💤');
  }

  // ===== 废纸篓 =====
  function openTrash() {
    const items = C().trash;
    let sel = null;

    const shell = document.createElement('div');
    shell.className = 'finder-win col';
    const toolbar = finderToolbar('废纸篓');
    shell.appendChild(toolbar);

    const bodyRow = document.createElement('div');
    bodyRow.className = 'finder-body';

    const main = document.createElement('div');
    main.className = 'finder-main';
    bodyRow.appendChild(finderFavSidebar({ selId: null, main, toolbar }));
    const head = document.createElement('div');
    head.className = 'trash-head';
    head.innerHTML = `<span class="t">废纸篓</span><span class="c">${items.length} 个项目</span>`;
    main.appendChild(head);

    const list = document.createElement('div');
    list.className = 'trash-list';
    list.innerHTML = `<div class="trash-list-head"><span class="fn">名称</span><span class="fd">修改日期</span><span class="fs">大小</span><span class="fk">种类</span></div>`;
    items.forEach((it, i) => {
      const row = document.createElement('div');
      row.className = 'trash-row';
      row.innerHTML = `<span class="fic">${fileIconFor(it.name)}</span><span class="fn">${esc(it.name)}</span><span class="fd">${FILE_MTIME}</span><span class="fs">${formatSize(it.size)}</span><span class="fk">${fileKind(it.name, false)}</span>`;
      row.addEventListener('click', () => {
        list.querySelectorAll('.trash-row').forEach((r) => r.classList.remove('sel'));
        row.classList.add('sel');
        sel = i;
      });
      row.addEventListener('dblclick', () => WM.alert('无法打开', C().trashError, '🗑️'));
      list.appendChild(row);
    });
    main.appendChild(list);
    // 单击也给提示（PRD：点击后出现报错框）
    list.addEventListener('click', (e) => {
      const row = e.target.closest('.trash-row');
      if (row) setTimeout(() => WM.alert('无法打开', C().trashError, '🗑️'), 60);
    });

    bodyRow.appendChild(main);
    shell.appendChild(bodyRow);

    WM.open({ id: 'trash', appName: '废纸篓', title: '废纸篓', width: 820, height: 500, bodyEl: shell, dockId: 'trash', className: 'finder-window',
      onClose: () => Dock.setRunning('trash', false) });
    Dock.setRunning('trash', true);
  }

  // ===== 桌面文件夹 =====
  function openFolder(item) {
    const shell = document.createElement('div');
    shell.className = 'finder-win col';
    const toolbar = finderToolbar(item.name);
    shell.appendChild(toolbar);

    const bodyRow = document.createElement('div');
    bodyRow.className = 'finder-body';

    const main = document.createElement('div');
    main.className = 'finder-main';
    bodyRow.appendChild(finderFavSidebar({ selId: 'desktop', main, toolbar }));
    if (!item.folder || item.folder.length === 0) {
      main.appendChild(finderEmpty('此文件夹为空'));
    } else {
      main.appendChild(finderFileList(item.folder.map((f) => {
        const mdText = f.md != null ? f.md : (f.mdEl ? (document.getElementById(f.mdEl) || {}).textContent : null);
        return {
          name: f.name,
          icon: f.icon,
          size: f.size,
          file: f.file,
          open: mdText != null ? () => openMd({ id: f.id || item.id + '-' + f.name, title: f.name, md: mdText }) : undefined,
        };
      })));
    }

    bodyRow.appendChild(main);
    shell.appendChild(bodyRow);

    WM.open({ id: 'folder-' + item.id, appName: '访达', title: item.name, width: 840, height: 520, bodyEl: shell, className: 'finder-window' });
  }

  // ===== 桌面 md 文件 =====
  function openMd(item) {
    const view = document.createElement('div');
    view.className = 'md-view';
    view.innerHTML = renderMd(item.md || '');
    WM.open({ id: 'md-' + item.id, appName: '文本编辑', title: item.title || item.name, width: 760, height: 580, bodyEl: view });
  }

  // ===== 访达 Finder =====
  const FINDER_APP_IDS = ['about', 'notes', 'chrome', 'guestbook', 'wechat', 'procrastination', 'mbti'];
  function finderApps() {
    return C().dockItems.filter((d) => FINDER_APP_IDS.includes(d.id));
  }

  // 侧边栏小图标（16px 单色）
  function sideIcon(id) {
    const S = (p) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
    switch (id) {
      case 'airdrop': return S('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="15.6" r="1.1" fill="currentColor" stroke="none"/><path d="M9.1 15.6a2.9 2.9 0 0 1 5.8 0"/><path d="M6.5 15.6a5.5 5.5 0 0 1 11 0"/>');
      case 'recents': return S('<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>');
      case 'apps': return S('<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>');
      case 'desktop': return S('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>');
      case 'downloads': return S('<path d="M12 4v10m0 0l-4-4m4 4l4-4"/><path d="M5 18h14"/>');
      case 'photos': return S('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M4 17l5-5 4 4 3-3 4 4"/>');
      default: return '';
    }
  }

  // ===== 访达风格：顶部工具栏（访达 / 文件夹 / 废纸篓 复用，纯装饰）=====
  function tbIcon(name) {
    const S = (p, w) => `<svg viewBox="0 0 24 24" width="${w || 18}" height="${w || 18}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
    switch (name) {
      case 'back': return S('<path d="M15 5l-7 7 7 7"/>', 17);
      case 'fwd': return S('<path d="M9 5l7 7-7 7"/>', 17);
      case 'grid': return S('<rect x="4" y="4" width="7" height="7" rx="1.4"/><rect x="13" y="4" width="7" height="7" rx="1.4"/><rect x="4" y="13" width="7" height="7" rx="1.4"/><rect x="13" y="13" width="7" height="7" rx="1.4"/>');
      case 'list': return S('<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>');
      case 'cols': return S('<rect x="4" y="5" width="16" height="14" rx="1.6"/><path d="M10 5v14M15 5v14"/>');
      case 'gallery': return S('<rect x="4" y="6" width="16" height="10" rx="1.4"/><path d="M7 20h10"/>');
      case 'group': return S('<rect x="4" y="5" width="7" height="6" rx="1.2"/><rect x="4" y="14" width="7" height="5" rx="1.2"/><path d="M14 7h6M14 16h6"/>');
      case 'share': return S('<path d="M12 15V4m0 0l-3.2 3.2M12 4l3.2 3.2"/><path d="M6 12v6a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 18v-6"/>');
      case 'tag': return S('<path d="M4 12.5V5.5A1.5 1.5 0 0 1 5.5 4h7L20 11.5 12.5 19 4 12.5z"/><circle cx="8.5" cy="8.5" r="1.2"/>');
      case 'more': return S('<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>');
      case 'search': return S('<circle cx="11" cy="11" r="6"/><path d="M20 20l-3.5-3.5"/>');
      case 'chev': return S('<path d="M8 10l4 4 4-4"/>', 12);
      default: return '';
    }
  }

  function finderToolbar(locationName) {
    const bar = document.createElement('div');
    bar.className = 'finder-toolbar';
    bar.innerHTML =
      `<div class="ftb-nav">` +
        `<button class="ftb-btn" title="后退">${tbIcon('back')}</button>` +
        `<button class="ftb-btn" title="前进">${tbIcon('fwd')}</button>` +
      `</div>` +
      `<div class="ftb-loc">${esc(locationName || '')}</div>` +
      `<div class="ftb-spring"></div>` +
      `<div class="ftb-views">` +
        `<button class="ftb-btn" title="以图标显示">${tbIcon('grid')}</button>` +
        `<button class="ftb-btn sel" title="以列表显示">${tbIcon('list')}</button>` +
        `<button class="ftb-btn" title="以分栏显示">${tbIcon('cols')}</button>` +
        `<button class="ftb-btn" title="以画廊显示">${tbIcon('gallery')}</button>` +
      `</div>` +
      `<div class="ftb-group"><button class="ftb-btn" title="分组">${tbIcon('group')}</button><span class="ftb-chev">${tbIcon('chev')}</span></div>` +
      `<button class="ftb-btn" title="共享">${tbIcon('share')}</button>` +
      `<button class="ftb-btn" title="标签">${tbIcon('tag')}</button>` +
      `<div class="ftb-group"><button class="ftb-btn" title="更多">${tbIcon('more')}</button><span class="ftb-chev">${tbIcon('chev')}</span></div>` +
      `<button class="ftb-btn" title="搜索">${tbIcon('search')}</button>`;
    return bar;
  }

  // ===== 访达风格：个人收藏侧边栏（文件夹 / 废纸篓 复用，纯装饰）=====
  // 维持与「访达」一致的最初几个选项，不新增
  const FAV_SIDE = [
    { sec: '个人收藏' },
    { id: 'airdrop', name: '隔空投送' },
    { id: 'recents', name: '最近使用' },
    { id: 'apps', name: '应用程序' },
    { id: 'desktop', name: '桌面' },
    { id: 'downloads', name: '下载' },
    { id: 'photos', name: '图片' },
  ];

  // 个人收藏侧边栏（文件夹 / 废纸篓 复用）；传入 main/toolbar 后可点击切换到访达标准分类
  function finderFavSidebar(opts) {
    opts = opts || {};
    const selId = opts.selId || null;
    const main = opts.main || null;
    const toolbar = opts.toolbar || null;
    const side = document.createElement('div');
    side.className = 'finder-side';
    FAV_SIDE.forEach((it) => {
      if (it.sec) {
        const t = document.createElement('div');
        t.className = 'finder-side-title';
        t.textContent = it.sec;
        side.appendChild(t);
        return;
      }
      const tab = document.createElement('div');
      tab.className = 'finder-tab' + (it.id === selId ? ' sel' : '');
      tab.dataset.id = it.id;
      tab.innerHTML = `<span class="finder-tab-ic">${sideIcon(it.id)}</span><span>${esc(it.name)}</span>`;
      if (main) {
        tab.addEventListener('click', () => {
          side.querySelectorAll('.finder-tab').forEach((x) => x.classList.toggle('sel', x === tab));
          if (toolbar) { const loc = toolbar.querySelector('.ftb-loc'); if (loc) loc.textContent = it.name; }
          renderFinderTab(main, it.id);
        });
      }
      side.appendChild(tab);
    });
    return side;
  }

  function finderEmpty(text) {
    const d = document.createElement('div');
    d.className = 'finder-empty';
    d.textContent = text;
    return d;
  }

  // 文件列表（含表头），f.file 可点击打开
  // 触摸设备（移动端）双击不可靠：双击会触发缩放而非 dblclick，
  // 因此在粗指针设备上补充单击(tap)即可打开，桌面端保持双击习惯。
  const IS_TOUCH = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  function bindOpen(el, fn) {
    el.addEventListener('dblclick', fn);
    if (IS_TOUCH) el.addEventListener('click', fn);
  }

  function finderFileList(files) {
    const list = document.createElement('div');
    list.className = 'finder-list';
    list.innerHTML = `<div class="finder-list-head"><span class="fn">名称</span><span class="fd">修改日期</span><span class="fs">大小</span><span class="fk">种类</span></div>`;
    files.forEach((f) => {
      const row = document.createElement('div');
      row.className = 'finder-row';
      const isFolder = f.type === 'folder' || f.type === 'folder-empty' || f.icon === 'folder';
      const icon = isFolder ? Icons.folder : fileIconFor(f.name);
      const sizeText = isFolder || f.size == null ? '--' : formatSize(f.size);
      row.innerHTML = `<span class="fic">${icon}</span><span class="fn">${esc(f.name)}</span><span class="fd">${FILE_MTIME}</span><span class="fs">${sizeText}</span><span class="fk">${fileKind(f.name, isFolder)}</span>`;
      if (f.file) {
        row.classList.add('openable');
        row.title = (IS_TOUCH ? '点按打开：' : '双击打开：') + f.name;
        bindOpen(row, () => window.open(f.file, '_blank', 'noopener'));
      } else if (f.open) {
        row.classList.add('openable');
        bindOpen(row, f.open);
      } else {
        bindOpen(row, () => WM.alert('无法打开', '这份还只在我的硬盘里。', '📄'));
      }
      list.appendChild(row);
    });
    return list;
  }

  // 应用程序网格
  function finderAppGrid() {
    const grid = document.createElement('div');
    grid.className = 'finder-appgrid';
    finderApps().forEach((item) => {
      const cell = document.createElement('div');
      cell.className = 'finder-appcell';
      cell.title = '打开 ' + item.name;
      const icon = item.image
        ? `<img src="${item.image}" alt="${item.name}">`
        : (Icons[item.icon] || Icons.finder);
      cell.innerHTML = `<div class="fac-ic">${icon}</div><div class="fac-lbl">${esc(item.name)}</div>`;
      bindOpen(cell, () => openDockItem(item));
      grid.appendChild(cell);
    });
    return grid;
  }

  // 图片画廊（图片 tab）
  function finderPhotoGallery() {
    const photos = ['assets/img/photos/photo1.jpg'];
    const grid = document.createElement('div');
    grid.className = 'finder-photos';
    photos.forEach((src) => {
      const cell = document.createElement('div');
      cell.className = 'finder-photo';
      cell.innerHTML = `<img src="${src}" alt="照片" loading="lazy">`;
      cell.addEventListener('click', () => window.open(src, '_blank', 'noopener'));
      grid.appendChild(cell);
    });
    return grid;
  }

  // 访达标准分类的主区渲染（访达 / 文件夹 / 废纸篓 侧边栏点击时复用）
  function renderFinderTab(main, id) {
    main.innerHTML = '';
    if (id === 'airdrop') { main.appendChild(finderEmpty('未发现附近的人')); return; }
    if (id === 'downloads') { main.appendChild(finderEmpty('“下载”文件夹为空')); return; }
    if (id === 'recents') {
      main.appendChild(finderFileList([
        { name: '《三命通会》-万民英.pdf', file: 'assets/xuanxue/sanmingtonghui.pdf', size: 2265794 },
      ]));
      return;
    }
    if (id === 'apps') { main.appendChild(finderAppGrid()); return; }
    if (id === 'photos') { main.appendChild(finderPhotoGallery()); return; }
    if (id === 'desktop') {
      const files = C().desktopItems.map((it) => ({
        name: it.name, type: it.type, icon: it.icon, open: () => openDesktopItem(it),
      }));
      main.appendChild(finderFileList(files));
      return;
    }
  }

  function openFinder() {
    const app = document.createElement('div');
    app.className = 'finder-win col';

    const toolbar = finderToolbar('最近使用');
    app.appendChild(toolbar);

    const bodyRow = document.createElement('div');
    bodyRow.className = 'finder-body';

    const side = document.createElement('div');
    side.className = 'finder-side';
    side.innerHTML = `<div class="finder-side-title">个人收藏</div>`;

    const main = document.createElement('div');
    main.className = 'finder-main';

    const tabs = [
      { id: 'airdrop', name: '隔空投送' },
      { id: 'recents', name: '最近使用' },
      { id: 'apps', name: '应用程序' },
      { id: 'desktop', name: '桌面' },
      { id: 'downloads', name: '下载' },
      { id: 'photos', name: '图片' },
    ];

    function renderTab(id) {
      renderFinderTab(main, id);
    }

    tabs.forEach((t) => {
      const tab = document.createElement('div');
      tab.className = 'finder-tab';
      tab.dataset.id = t.id;
      tab.innerHTML = `<span class="finder-tab-ic">${sideIcon(t.id)}</span><span>${t.name}</span>`;
      tab.addEventListener('click', () => {
        side.querySelectorAll('.finder-tab').forEach((x) => x.classList.toggle('sel', x === tab));
        toolbar.querySelector('.ftb-loc').textContent = t.name;
        renderTab(t.id);
      });
      side.appendChild(tab);
    });

    bodyRow.appendChild(side);
    bodyRow.appendChild(main);
    app.appendChild(bodyRow);

    // 默认选中「最近使用」
    const first = side.querySelector('.finder-tab[data-id="recents"]');
    first.classList.add('sel');
    renderTab('recents');

    WM.open({
      id: 'finder', appName: '访达', title: '访达', width: 900, height: 560, bodyEl: app, dockId: 'finder', className: 'finder-window',
      onClose: () => Dock.setRunning('finder', false),
    });
    Dock.setRunning('finder', true);
  }

  // ===== 启动台 Launchpad =====
  function openLaunchpad() {
    const screen = document.getElementById('desktop-screen');
    // 已打开则忽略
    if (screen.querySelector('.launchpad-mask')) return;

    const mask = document.createElement('div');
    mask.className = 'launchpad-mask';
    const grid = document.createElement('div');
    grid.className = 'launchpad-grid';

    finderApps().forEach((item) => {
      const cell = document.createElement('div');
      cell.className = 'launchpad-item';
      const icon = item.image
        ? `<img src="${item.image}" alt="${item.name}">`
        : (Icons[item.icon] || Icons.finder);
      cell.innerHTML = `<div class="lp-ic">${icon}</div><div class="lp-lbl">${esc(item.name)}</div>`;
      cell.addEventListener('click', () => { close(); openDockItem(item); });
      grid.appendChild(cell);
    });
    mask.appendChild(grid);

    function close() {
      mask.classList.remove('show');
      mask.classList.add('hide');
      document.removeEventListener('keydown', onKey, true);
      setTimeout(() => mask.remove(), 240);
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    }
    mask.addEventListener('click', (e) => { if (e.target === mask) close(); });
    document.addEventListener('keydown', onKey, true);

    screen.appendChild(mask);
    requestAnimationFrame(() => mask.classList.add('show'));
  }

  // 分发
  function openDesktopItem(item) {
    if (item.type === 'md') openMd(item);
    else if (item.type === 'link') window.open(item.url, '_blank', 'noopener');
    else openFolder(item);
  }
  function openDockItem(item) {
    switch (item.type) {
      case 'finder': openFinder(); break;
      case 'launchpad': openLaunchpad(); break;
      case 'about': openAbout(); break;
      case 'notes': openNotes(); break;
      case 'chrome': openChrome(); break;
      case 'guestbook': openGuestbook(); break;
      case 'wechat': openWechat(); break;
      case 'error-app': openErrorApp(); break;
      case 'trash': openTrash(); break;
      case 'mbti':
        WM.open({ id: 'mbti', appName: 'MBTI 赌局', title: 'MBTI 赌局', width: 420, height: 370, bodyEl: buildMbtiGame(), dockId: 'mbti' });
        break;
    }
  }

  return { openDesktopItem, openDockItem };
})();
