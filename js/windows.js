/**
 * 窗口管理器：创建、拖拽、置顶、关闭、最小化、最大化、聚焦。
 */
window.WM = (function () {
  const layer = () => document.getElementById('window-layer');
  let zTop = 100;
  const windows = new Map(); // id -> {el, ...state}
  const changeCbs = [];
  function onChange(cb) { changeCbs.push(cb); }
  function emitChange() { changeCbs.forEach((c) => c()); }

  function bringToFront(el) {
    zTop += 1;
    el.style.zIndex = zTop;
    document.querySelectorAll('.window').forEach((w) => w.classList.add('unfocused'));
    el.classList.remove('unfocused');
    const appName = el.dataset.appName;
    if (appName) document.getElementById('menu-app-name').textContent = appName;
  }

  function isMobile() { return window.innerWidth < 1024; }

  /**
   * opts: { id, title, appName, width, height, x, y, bodyEl|bodyHTML,
   *         onlyClose, disableMax, className, onClose }
   */
  function open(opts) {
    // 单例：已存在则聚焦（除非 allowMulti）
    if (opts.id && windows.has(opts.id) && !opts.allowMulti) {
      const st = windows.get(opts.id);
      restoreIfMin(st);
      bringToFront(st.el);
      return st.el;
    }

    // 移动端：桌面同时只保留一个窗口——打开新窗口前关闭其他所有窗口，
    // 避免同 app 不同 id（不同人的关于我 / 不同文件夹 / 不同 md 文档）在小屏堆叠。
    // 例外：散落型窗口（.about-win / .xhs-window）本来就是"关于我"一次多开的
    // 设计（contact/edu/rocky/work/process/mbti + 小红书图窗），彼此不能互斥；
    // 打开散落型时也不该把其它非散落窗口清掉。
    const floatingOpen = /about-win|xhs-window/.test(opts.className || '');
    if (isMobile() && !floatingOpen) {
      Array.from(windows.entries()).forEach(([id, st]) => {
        if (/about-win|xhs-window/.test(st.el.className)) return;
        close(id);
      });
    }

    const el = document.createElement('div');
    el.className = 'window opening' + (opts.className ? ' ' + opts.className : '');
    el.dataset.appName = opts.appName || opts.title || '';

    const w = opts.width || 460;
    const h = opts.height || 340;
    el.style.width = w + 'px';
    if (opts.height) el.style.height = h + 'px';

    // 位置
    let x = opts.x, y = opts.y;
    if (x == null || y == null) {
      const vw = window.innerWidth, vh = window.innerHeight;
      x = Math.max(20, (vw - w) / 2 + (Math.random() * 120 - 60));
      y = Math.max(40, (vh - h) / 2 + (Math.random() * 80 - 40));
    }
    x = Math.min(Math.max(4, x), Math.max(4, window.innerWidth - w - 4));
    y = Math.min(Math.max(30, y), Math.max(30, window.innerHeight - 120));
    el.style.left = x + 'px';
    el.style.top = y + 'px';

    // header
    const header = document.createElement('div');
    header.className = 'win-header';
    const maxDisabled = opts.disableMax || opts.onlyClose;
    const minDisabled = opts.onlyClose;
    header.innerHTML = `
      <div class="traffic">
        <button class="tl close" title="关闭"><svg viewBox="0 0 12 12" width="7" height="7"><path stroke="#4d0000" stroke-width="1.6" d="M3 3l6 6M9 3l-6 6" stroke-linecap="round"/></svg></button>
        <button class="tl min ${minDisabled ? 'disabled' : ''}" title="最小化">${minDisabled ? '' : '<svg viewBox="0 0 12 12" width="8" height="8"><path stroke="#7a5200" stroke-width="1.6" d="M3 6h6" stroke-linecap="round"/></svg>'}</button>
        <button class="tl max ${maxDisabled ? 'disabled' : ''}" title="缩放">${maxDisabled ? '' : '<svg viewBox="0 0 12 12" width="8" height="8"><path stroke="#0a5200" stroke-width="1.6" d="M6 3v6M3 6h6" stroke-linecap="round"/></svg>'}</button>
      </div>
      <div class="win-title">${opts.title || ''}</div>
    `;
    el.appendChild(header);

    // body
    const body = document.createElement('div');
    body.className = 'win-body';
    if (opts.bodyEl) body.appendChild(opts.bodyEl);
    else if (opts.bodyHTML) body.innerHTML = opts.bodyHTML;
    el.appendChild(body);

    layer().appendChild(el);

    const state = {
      el, id: opts.id, onClose: opts.onClose,
      minimized: false, maximized: false,
      prev: null, dockId: opts.dockId,
    };
    if (opts.id) windows.set(opts.id, state);
    else { state.id = '_w' + Math.random().toString(36).slice(2); windows.set(state.id, state); }

    bringToFront(el);
    el.addEventListener('mousedown', () => bringToFront(el));
    setTimeout(() => el.classList.remove('opening'), 280);

    // 交通灯
    header.querySelector('.tl.close').addEventListener('click', (e) => { e.stopPropagation(); close(state.id); });
    if (!minDisabled) header.querySelector('.tl.min').addEventListener('click', (e) => { e.stopPropagation(); minimize(state.id); });
    if (!maxDisabled) header.querySelector('.tl.max').addEventListener('click', (e) => { e.stopPropagation(); toggleMax(state); });

    // 双击顶部栏放大/还原窗口
    if (!maxDisabled) header.addEventListener('dblclick', (e) => {
      if (e.target.closest('.tl')) return;
      toggleMax(state);
    });

    // 移动端「散落型」窗口（关于我、小红书图窗）初始自由散落；其余先按 CSS 固定居中布局。
    // 但所有窗口均可通过顶部栏拖动。
    const floating = /about-win|xhs-window/.test(opts.className || '');
    enableDrag(el, header, () => state.maximized);

    // 移动端：非散落型窗口，在屏幕可用区域内垂直居中（宽度已由 CSS 固定为居中的 94vw）
    if (isMobile() && !floating) {
      requestAnimationFrame(() => {
        const topBar = 34, dockH = 120;
        const avail = window.innerHeight - topBar - dockH;
        const eh = el.offsetHeight;
        const ny = Math.max(topBar, topBar + (avail - eh) / 2);
        el.style.setProperty('top', ny + 'px', 'important');
      });
    }

    emitChange();
    return el;
  }

  function enableDrag(el, handle, isMaxed) {
    let sx, sy, ox, oy, dragging = false;
    function start(cx, cy, e) {
      if (e.target.closest('.tl')) return;
      if (isMaxed()) return;
      dragging = true;
      sx = cx; sy = cy;
      // 用实际渲染位置作为拖拽起点：移动端窗口位置由 CSS !important 决定，
      // 与内联 style.left/top 可能不一致，直接读 rect 可避免第一次拖动跳位。
      const r = el.getBoundingClientRect();
      ox = r.left;
      oy = r.top;
      document.body.style.userSelect = 'none';
    }
    function move(cx, cy) {
      if (!dragging) return;
      let nx = ox + (cx - sx);
      let ny = oy + (cy - sy);
      ny = Math.max(26, ny);
      nx = Math.min(Math.max(-el.offsetWidth + 80, nx), window.innerWidth - 80);
      ny = Math.min(ny, window.innerHeight - 40);
      // 移动端窗口位置可能带 !important，用 setProperty 覆盖
      el.style.setProperty('left', nx + 'px', 'important');
      el.style.setProperty('top', ny + 'px', 'important');
    }
    function end() { dragging = false; document.body.style.userSelect = ''; }

    // 移动端：整个窗口都可触摸拖拽；桌面端：仍只在顶部栏用鼠标拖拽
    // 但需避开可交互元素（按钮/输入/链接）和可滚动内容，否则会破坏点击与滚动。
    function canTouchDrag(target) {
      if (target.closest('.win-header')) return true;
      if (target.closest('a, button, input, textarea, select, [contenteditable="true"], .no-drag')) return false;
      let node = target;
      while (node && node !== el) {
        if (node.scrollHeight - node.clientHeight > 2 && /auto|scroll/.test(getComputedStyle(node).overflowY)) return false;
        node = node.parentElement;
      }
      return true;
    }

    handle.addEventListener('mousedown', (e) => { start(e.clientX, e.clientY, e); if (dragging) e.preventDefault(); });
    window.addEventListener('mousemove', (e) => move(e.clientX, e.clientY));
    window.addEventListener('mouseup', end);

    const touchTarget = isMobile() ? el : handle;
    touchTarget.addEventListener('touchstart', (e) => {
      if (touchTarget === el && !canTouchDrag(e.target)) return;
      const t = e.touches[0]; start(t.clientX, t.clientY, e);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      const t = e.touches[0];
      move(t.clientX, t.clientY);
      e.preventDefault();
    }, { passive: false });
    window.addEventListener('touchend', end);
    window.addEventListener('touchcancel', end);
  }

  function close(id) {
    const st = windows.get(id);
    if (!st) return;
    st.el.classList.add('closing');
    setTimeout(() => {
      st.el.remove();
      windows.delete(id);
      if (st.onClose) st.onClose();
      Dock.syncRunning();
      emitChange();
    }, 190);
  }

  function minimize(id) {
    const st = windows.get(id);
    if (!st || st.minimized) return;
    const dockEl = st.dockId ? document.querySelector(`.dock-item[data-id="${st.dockId}"]`) : null;
    const target = dockEl ? dockEl.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight };
    const r = st.el.getBoundingClientRect();
    const tx = target.left + (dockEl ? dockEl.offsetWidth / 2 : 0);
    const dx = tx - r.left, dy = target.top - r.top;
    st.el.style.setProperty('--gx', dx + 'px');
    st.el.style.setProperty('--gy', dy + 'px');
    st.el.style.transformOrigin = 'top left';
    st.el.classList.remove('genie-restore');
    st.el.classList.add('minimizing');
    st.minimized = true;
    setTimeout(() => { st.el.style.display = 'none'; }, 500);
  }

  function restoreIfMin(st) {
    if (!st.minimized) return;
    st.el.style.display = '';
    st.el.classList.remove('minimizing');
    // 触发重排后再加恢复动画，确保动画从压缩态开始播放
    void st.el.offsetWidth;
    st.el.classList.add('genie-restore');
    st.minimized = false;
    setTimeout(() => {
      st.el.classList.remove('genie-restore');
      st.el.style.transform = '';
    }, 480);
  }

  function toggleMax(st) {
    if (!st.maximized) {
      st.prev = { left: st.el.style.left, top: st.el.style.top, width: st.el.style.width, height: st.el.style.height };
      st.el.style.left = '4px';
      st.el.style.top = '30px';
      st.el.style.width = (window.innerWidth - 8) + 'px';
      st.el.style.height = (window.innerHeight - 108) + 'px';
      st.maximized = true;
    } else {
      Object.assign(st.el.style, st.prev);
      st.maximized = false;
    }
  }

  function toggleById(id) {
    const st = windows.get(id);
    if (!st) return false;
    if (st.minimized) { restoreIfMin(st); bringToFront(st.el); }
    else minimize(id);
    return true;
  }

  function isOpen(id) { return windows.has(id); }
  function focus(id) { const st = windows.get(id); if (st) { restoreIfMin(st); bringToFront(st.el); } }

  function closeAll(filter) {
    Array.from(windows.keys()).forEach((id) => {
      if (!filter || filter(windows.get(id))) close(id);
    });
  }

  // 报错弹窗
  function alert(title, msg, icon) {
    const mask = document.createElement('div');
    mask.className = 'alert-mask';
    mask.innerHTML = `
      <div class="alert-box">
        <div class="alert-icon">${icon || '⚠️'}</div>
        <div class="alert-title">${title}</div>
        <div class="alert-msg">${msg || ''}</div>
        <button class="btn btn-primary">好</button>
      </div>`;
    document.getElementById('desktop-screen').appendChild(mask);
    const done = () => mask.remove();
    mask.querySelector('.btn').addEventListener('click', done);
    mask.addEventListener('click', (e) => { if (e.target === mask) done(); });
  }

  return { open, close, minimize, focus, isOpen, toggleById, closeAll, onChange, alert, windows };
})();
