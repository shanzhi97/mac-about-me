/**
 * 系统主流程：开机动画 → 登录 → 桌面。
 * 时钟、菜单栏、桌面图标、键盘快捷键。
 */
(function () {
  const $ = (id) => document.getElementById(id);
  const isTouch = () => window.matchMedia('(max-width: 1023px)').matches
    || ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

  // ---------- 时钟 ----------
  const WEEK = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  function fmtLoginDate(d) { return `${WEEK[d.getDay()]} ${d.getMonth() + 1}月${d.getDate()}日`; }
  function fmtLoginTime(d) { return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; }
  function fmtMenuClock(d) {
    const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    // 移动端空间有限：省略星期，只保留月日 + 时间
    if (window.innerWidth < 1024) return `${d.getMonth() + 1}月${d.getDate()}日 ${hm}`;
    return `${d.getMonth() + 1}月${d.getDate()}日 ${WEEK[d.getDay()]} ${hm}`;
  }
  function tick() {
    const d = new Date();
    const ld = $('login-date'), lt = $('login-time'), mc = $('menu-clock');
    if (ld) ld.textContent = fmtLoginDate(d);
    if (lt) lt.textContent = fmtLoginTime(d);
    if (mc) mc.textContent = fmtMenuClock(d);
  }
  setInterval(tick, 1000);
  tick();

  // ---------- 启动流程 ----------
  // 预热桌面所需图片：dock 图标、桌面图标、壁纸。开机进度条阶段并行下载，
  // 登录进入桌面时已在缓存中，避免图标 pop-in。
  const _preloadCache = [];
  function preloadAssets() {
    if (_preloadCache.length) return; // 只跑一次
    const cfg = window.OS_CONFIG || {};
    const urls = new Set(['assets/img/wallpaper.jpg']);
    (cfg.dockItems || []).forEach((it) => { if (it.image) urls.add(it.image); });
    (cfg.desktopItems || []).forEach((it) => { if (it.image) urls.add(it.image); });
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
      _preloadCache.push(img); // 持有引用防止被 GC 中断下载
    });
  }

  function boot() {
    const bar = document.querySelector('.boot-progress-bar');
    const dur = 1300 + Math.random() * 300; // 1.3–1.6s，更利落
    preloadAssets(); // 进度条阶段预热图标/壁纸，桌面一出现即就位，无 pop-in
    requestAnimationFrame(() => {
      bar.style.transition = `width ${dur}ms cubic-bezier(0.22,1,0.36,1)`;
      bar.style.width = '100%';
    });
    setTimeout(() => {
      const b = $('boot-screen');
      b.style.opacity = '0';
      setTimeout(() => { b.classList.add('hidden'); showLogin(); }, 420);
    }, dur + 120);
  }

  // ---------- 登录 ----------
  function showLogin() {
    $('login-screen').classList.remove('hidden');
    tick();
    const form = $('login-form');
    const pwd = $('login-password');
    const hint = $('login-hint');
    pwd.focus();
    let unlocked = false;

    function tryUnlock() {
      if (unlocked) return;
      if (pwd.value === window.OS_CONFIG.auth.password) {
        unlocked = true;
        enterDesktop();
      } else {
        pwd.classList.add('shake');
        hint.textContent = '密码不对哦，提示：facai';
        setTimeout(() => pwd.classList.remove('shake'), 460);
        pwd.value = '';
      }
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); tryUnlock(); });
    // 输入正确后，点击任意区域也可进入
    $('login-screen').addEventListener('click', () => {
      if (!unlocked && pwd.value === window.OS_CONFIG.auth.password) tryUnlock();
    });
  }

  function enterDesktop() {
    const login = $('login-screen');
    login.style.transition = 'opacity 0.5s ease';
    login.style.opacity = '0';
    setTimeout(() => {
      login.classList.add('hidden');
      $('desktop-screen').classList.remove('hidden');
      initDesktop();
    }, 500);
  }

  // ---------- 桌面 ----------
  function initDesktop() {
    renderDesktopIcons();
    Dock.render();
    tick();

    $('close-all-btn').addEventListener('click', () => WM.closeAll());
    // 只要有任意窗口打开，就显示「一键关闭所有窗口」按钮
    WM.onChange(() => $('close-all-btn').classList.toggle('hidden', WM.windows.size === 0));

    // 点击桌面空白取消选中
    $('desktop-screen').addEventListener('mousedown', (e) => {
      if (e.target.closest('.desk-icon') || e.target.closest('.window') || e.target.closest('.dock') || e.target.closest('.menu-bar')) return;
      document.querySelectorAll('.desk-icon.selected').forEach((i) => i.classList.remove('selected'));
      $('menu-app-name').textContent = '访达';
    });

    // 键盘快捷键：Esc / ⌘W 关闭聚焦窗口
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'w')) {
        const focused = getFocusedWindow();
        if (focused) { e.preventDefault(); WM.close(focused); }
      }
    });

    // 窄屏顶部菜单栏放不下：支持左右拖动查看
    enableMenuBarDrag($('menu-bar'));

    // 按当前时间段弹出问候通知
    showTimeNotif();
  }

  // 顶部菜单栏横向拖动：触摸端交给原生惯性滚动，鼠标端支持按住拖；
  // 首次进入若内容溢出，轻微来回滑一下提示可横拖。
  function enableMenuBarDrag(bar) {
    if (!bar) return;
    let startX = 0, startScroll = 0, dragging = false;

    bar.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      if (bar.scrollWidth <= bar.clientWidth) return;
      dragging = true;
      startX = e.clientX;
      startScroll = bar.scrollLeft;
      bar.classList.add('dragging');
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      bar.scrollLeft = startScroll - (e.clientX - startX);
    });
    const stop = () => { dragging = false; bar.classList.remove('dragging'); };
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);

    if (bar.scrollWidth > bar.clientWidth) {
      setTimeout(() => {
        bar.scrollTo({ left: bar.scrollWidth, behavior: 'smooth' });
        setTimeout(() => bar.scrollTo({ left: 0, behavior: 'smooth' }), 700);
      }, 600);
    }
  }

  function timeGreeting(h) {
    // 22:00–04:00 深夜
    if (h >= 22 || h < 4) return { icon: '🌙', text: '这么晚还不睡？' };
    // 04:00–09:00 清晨
    if (h < 9) return { icon: '🌅', text: '起这么早？' };
    // 09:00–12:00 与 14:00–18:00 工作时段
    if ((h >= 9 && h < 12) || (h >= 14 && h < 18)) return { icon: '💼', text: '恭喜解锁小郭的空间' };
    // 12:00–14:00 与 18:00–20:00 饭点
    if ((h >= 12 && h < 14) || (h >= 18 && h < 20)) return { icon: '🍚', text: '该吃饭了哈' };
    // 20:00–22:00 下班
    return { icon: '🛋️', text: '恭喜解锁小郭的空间' };
  }

  function showTimeNotif() {
    const layer = $('notif-layer');
    if (!layer) return;

    const g = timeGreeting(new Date().getHours());
    const card = document.createElement('div');
    card.className = 'notif';
    card.innerHTML =
      '<div class="notif-icon"></div>' +
      '<div class="notif-body">' +
        '<div class="notif-title">系统提醒</div>' +
        '<div class="notif-text"></div>' +
      '</div>' +
      '<button class="notif-close" aria-label="关闭">✕</button>';
    card.querySelector('.notif-icon').textContent = g.icon;
    card.querySelector('.notif-text').textContent = g.text;
    layer.appendChild(card);

    // 入场动画
    requestAnimationFrame(() => card.classList.add('show'));

    const dismiss = () => {
      card.classList.remove('show');
      card.classList.add('hide');
      setTimeout(() => card.remove(), 450);
    };
    card.querySelector('.notif-close').addEventListener('click', dismiss);

    // 右滑推动隐藏：触屏手指滑动 / PC 鼠标或触控板拖拽
    let sx = 0, dx = 0, swiping = false;
    card.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (e.target.closest('.notif-close')) return;
      sx = e.clientX; dx = 0; swiping = true;
      card.classList.add('dragging');
      card.style.transition = 'none';
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener('pointermove', (e) => {
      if (!swiping) return;
      dx = e.clientX - sx;
      if (dx < 0) dx = 0; // 只允许向右推
      card.style.transform = `translateX(${dx}px)`;
    });
    const endSwipe = () => {
      if (!swiping) return;
      swiping = false;
      card.classList.remove('dragging');
      card.style.transition = '';
      card.style.transform = '';
      if (dx > 60) dismiss();
    };
    card.addEventListener('pointerup', endSwipe);
    card.addEventListener('pointercancel', endSwipe);

    // 触控板双指横向滑动（wheel deltaX）也可推走
    let wx = 0, wTimer = 0;
    card.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      wx = Math.max(0, wx - e.deltaX); // 向右滑时 deltaX 为负
      if (wx > 60) {
        clearTimeout(wTimer);
        card.style.transition = '';
        card.style.transform = '';
        dismiss();
        return;
      }
      card.style.transition = 'none';
      card.style.transform = `translateX(${wx}px)`;
      clearTimeout(wTimer);
      wTimer = setTimeout(() => {
        wx = 0;
        card.style.transition = '';
        card.style.transform = '';
      }, 160);
    }, { passive: false });
  }

  function getFocusedWindow() {
    let top = null, topZ = -1;
    WM.windows.forEach((st, id) => {
      if (st.minimized || st.el.style.display === 'none') return;
      const z = parseInt(st.el.style.zIndex || 0, 10);
      if (z > topZ) { topZ = z; top = id; }
    });
    return top;
  }

  function renderDesktopIcons() {
    const wrap = $('desktop-icons');
    wrap.innerHTML = '';
    window.OS_CONFIG.desktopItems.forEach((item) => {
      const el = document.createElement('div');
      el.className = 'desk-icon';
      el.tabIndex = 0;
      // 配置了 image 用真实图标 PNG，否则用内置 SVG
      const icon = item.image
        ? `<img src="${item.image}" alt="${item.name}" />`
        : (Icons[item.icon] || Icons.folder);
      el.innerHTML = `<div class="ic">${icon}</div><div class="lbl">${item.name}</div>`;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.desk-icon.selected').forEach((i) => i.classList.remove('selected'));
        el.classList.add('selected');
        // 移动端：单击即打开（触屏上 dblclick 不可靠）
        if (isTouch()) Apps.openDesktopItem(item);
      });
      el.addEventListener('dblclick', () => Apps.openDesktopItem(item));
      wrap.appendChild(el);
    });
  }

  // 启动
  window.addEventListener('DOMContentLoaded', boot);
  if (document.readyState !== 'loading') boot();
})();
