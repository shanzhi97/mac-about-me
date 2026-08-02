/**
 * 程序坞：渲染、磁性放大、运行指示点、点击打开/切换。
 */
window.Dock = (function () {
  const running = new Set();

  function render() {
    const dock = document.getElementById('dock');
    dock.innerHTML = '';
    const items = window.OS_CONFIG.dockItems;
    items.forEach((item, idx) => {
      // 废纸篓前加分隔线
      if (item.id === 'trash') {
        const sep = document.createElement('div');
        sep.className = 'dock-sep';
        dock.appendChild(sep);
      }
      const el = document.createElement('div');
      el.className = 'dock-item';
      el.dataset.id = item.id;
      // 配置了 image 用真实图标 PNG，否则用内置 SVG
      const icon = item.image
        ? `<img class="dock-ic" src="${item.image}" alt="${item.name}" />`
        : (Icons[item.icon] || Icons.finder);
      el.innerHTML = `${icon}
        <div class="dock-tip">${item.name}</div>
        <div class="dock-dot"></div>`;
      el.addEventListener('click', () => onClick(item));
      dock.appendChild(el);
    });
    enableMagnify(dock);
  }

  function onClick(item) {
    // 关于我是多窗口特殊处理
    if (item.type === 'about') {
      if (running.has('about')) { bounce(item.id); return; }
      Apps.openDockItem(item);
      return;
    }
    // 报错类不保持运行态
    if (item.type === 'error-app') { Apps.openDockItem(item); return; }
    // 启动台是全屏覆盖层，不作为常驻窗口管理
    if (item.type === 'launchpad') { Apps.openDockItem(item); return; }

    // 已运行 -> 切换最小化/恢复
    if (WM.isOpen(item.id)) {
      WM.toggleById(item.id);
      return;
    }
    bounce(item.id);
    Apps.openDockItem(item);
  }

  function bounce(id) {
    const el = document.querySelector(`.dock-item[data-id="${id}"]`);
    if (!el) return;
    el.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(-16px)' }, { transform: 'translateY(0)' }],
      { duration: 480, easing: 'cubic-bezier(0.28,0.84,0.42,1)' }
    );
  }

  // 磁性放大：根据鼠标水平距离缩放邻近图标
  // 关键优化：mouseenter 时缓存各图标基准中心/宽度（transform 不改变布局，缓存长期有效）；
  // mousemove 仅记录指针位置并用 rAF 每帧更新一次，帧内只写 transform（translateX+scale），
  // 不再逐帧 getBoundingClientRect（强制重排）、不再改 margin（触发布局），全部走 GPU 合成层。
  function enableMagnify(dock) {
    const MAX = 1.55, RANGE = 90;
    let base = [];        // [{ el, center, width }]
    let pointerX = null;  // 当前指针 X，null 表示已离开
    let rafId = 0;

    function measure() {
      base = Array.from(dock.querySelectorAll('.dock-item')).map((el) => {
        const r = el.getBoundingClientRect();
        return { el, center: r.left + r.width / 2, width: r.width };
      });
    }

    function apply() {
      rafId = 0;
      if (pointerX == null || !base.length) return;
      // 计算每个图标缩放，并按累计"额外宽度"外扩，使邻居让位而不重叠（仅 transform，无重排）
      const scales = base.map((b) => {
        const d = Math.abs(pointerX - b.center);
        return d < RANGE ? 1 + (MAX - 1) * (1 - d / RANGE) : 1;
      });
      let acc = 0;
      const offsets = base.map((b, i) => {
        const extra = (scales[i] - 1) * b.width;
        const off = acc + extra / 2;
        acc += extra;
        return off;
      });
      const half = acc / 2; // 让整体扩展围绕中部对称，避免整条 dock 单向漂移
      base.forEach((b, i) => {
        b.el.style.transform = `translateX(${(offsets[i] - half).toFixed(2)}px) scale(${scales[i].toFixed(3)})`;
      });
    }

    dock.addEventListener('mouseenter', () => { measure(); dock.classList.add('magnifying'); });
    dock.addEventListener('mousemove', (e) => {
      pointerX = e.clientX;
      if (!rafId) rafId = requestAnimationFrame(apply);
    });
    dock.addEventListener('mouseleave', () => {
      pointerX = null;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      dock.classList.remove('magnifying'); // 移除后恢复 CSS transition，让图标平滑归位
      base.forEach((b) => { b.el.style.transform = ''; });
    });
    window.addEventListener('resize', () => { if (pointerX != null) measure(); });
  }


  function setRunning(id, on) {
    const el = document.querySelector(`.dock-item[data-id="${id}"]`);
    if (on) { running.add(id); el && el.classList.add('running'); }
    else { running.delete(id); el && el.classList.remove('running'); }
  }

  // 关闭窗口后同步：单窗口 app 若已无窗口则熄灭指示点
  function syncRunning() {
    window.OS_CONFIG.dockItems.forEach((item) => {
      if (item.type === 'about' || item.type === 'error-app') return;
      if (!WM.isOpen(item.id)) setRunning(item.id, false);
    });
  }

  return { render, setRunning, syncRunning };
})();
