// Interactive desktop + mobile live preview mockups with viewport scaling and optional postMessage sync
(() => {
    const sections = document.querySelectorAll('[data-live]');
    if (!sections.length) return;

    sections.forEach((section) => {
        const origin = section.dataset.liveOrigin || '';
        const screens = [...section.querySelectorAll('[data-live-screen]')];
        const frames = [...section.querySelectorAll('[data-live-frame]')];
        const urlEl = section.querySelector('[data-live-url]');

        function fitScreens() {
            screens.forEach((screen) => {
                const vw = parseFloat(screen.dataset.vw) || 1440;
                const frame = screen.querySelector('iframe');
                if (!frame) return;
                const w = screen.clientWidth;
                const h = screen.clientHeight;
                if (!w || !h) return;
                const scale = w / vw;
                frame.style.width = vw + 'px';
                frame.style.height = Math.ceil(h / scale) + 'px';
                frame.style.transform = `scale(${scale})`;
            });
        }

        function loadFrames() {
            frames.forEach((frame) => {
                if (!frame.src && frame.dataset.src) {
                    frame.src = frame.dataset.src;
                }
            });
        }

        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(fitScreens);
            screens.forEach((s) => ro.observe(s));
        } else {
            window.addEventListener('resize', fitScreens);
        }
        fitScreens();

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    loadFrames();
                    io.disconnect();
                }
            }, { rootMargin: '200px 0px' });
            io.observe(section);
        } else {
            loadFrames();
        }

        // Optional cross-frame sync when the embedded site posts { type: 'vulpi-live-nav' | 'vulpi-live-scroll', ... }
        window.addEventListener('message', (e) => {
            if (origin && e.origin !== origin) return;
            const data = e.data;
            if (!data || typeof data !== 'object') return;
            const sourceFrame = frames.find((f) => f.contentWindow === e.source);
            if (!sourceFrame) return;

            if (data.type === 'vulpi-live-nav' && typeof data.url === 'string') {
                if (urlEl) {
                    try {
                        const u = new URL(data.url);
                        urlEl.textContent = u.host + u.pathname;
                    } catch {}
                }
                frames.forEach((f) => {
                    if (f !== sourceFrame) f.contentWindow?.postMessage({ type: 'vulpi-sync-nav', url: data.url }, origin);
                });
            } else if (data.type === 'vulpi-live-scroll' && typeof data.ratio === 'number') {
                frames.forEach((f) => {
                    if (f !== sourceFrame) f.contentWindow?.postMessage({ type: 'vulpi-sync-scroll', ratio: data.ratio }, origin);
                });
            }
        });
    });
})();
