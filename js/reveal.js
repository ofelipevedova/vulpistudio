// Entrance animations: elements fade/slide in as they enter the viewport.
(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    // [selector, variant]. Variants: up (default), scale, wipe (image clip reveal), zoom (inner image settles)
    const GROUPS = [
        ['.hero-copy h1 .line', 'hero', [0.06, 0.16]],
        ['.hero-copy > p', 'hero', [0.26]],
        ['.hero-copy > .btn', 'hero', [0.34]],
        ['.seal', 'scale', [0.18]],
        ['.hero-image', 'zoom'],
        ['.clients-label', 'up'],
        ['.clients-logos li', 'up'],
        ['.eyebrow', 'up'],
        ['main h2', 'up'],
        ['.who-main p', 'up'],
        ['.who-points article', 'up'],
        ['.wide-photo', 'wipe'],
        ['.avatar', 'scale'],
        ['blockquote .stars', 'up'],
        ['blockquote p', 'up'],
        ['blockquote footer', 'up'],
        ['.lead', 'up'],
        ['.stats > div', 'up'],
        ['.dark-photo', 'zoom'],
        ['.services-head > p', 'up'],
        ['.service-list li', 'up'],
        ['.blog-intro p', 'up'],
        ['.blog-intro .btn', 'up'],
        ['.post', 'up'],
        ['.projects-hero h1', 'hero', [0.06]],
        ['.projects-lead', 'hero', [0.18]],
        ['.case-card', 'up'],
        ['.footer-column', 'up'],
        ['.footer-bottom', 'up']
    ];
    const STEP = 90; // ms between siblings
    const seen = new Set();
    const proxy = new Map(); // observed element -> element to animate
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            const el = proxy.get(e.target) || e.target;
            el.classList.add('in');
            // remove helper classes afterwards so hover transitions (buttons, cards) work normally
            const total = parseFloat(el.style.getPropertyValue('--rd') || 0) * 1000 + 1500;
            setTimeout(() => el.classList.remove('rv', 'in', 'rv-up', 'rv-scale', 'rv-hero', 'rv-wipe', 'rv-zoom'), total);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    GROUPS.forEach(([sel, variant, delays]) => {
        document.querySelectorAll(sel).forEach((el) => {
            if (seen.has(el)) return;
            seen.add(el);
            const sibs = [...el.parentElement.children].filter((c) => c.matches(sel));
            const i = Math.max(0, sibs.indexOf(el));
            const d = delays ? delays[Math.min(i, delays.length - 1)] : (i * STEP) / 1000;
            el.style.setProperty('--rd', d + 's');
            el.classList.add('rv', 'rv-' + variant);
            // a fully clipped element may never report as visible, so watch its parent instead
            const target = variant === 'wipe' ? el.parentElement : el;
            proxy.set(target, el);
            io.observe(target);
        });
    });
})();
