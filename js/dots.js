// Animated dot pattern for the hero: dots fade in slowly and out, in a random order.
(() => {
    const canvas = document.querySelector('.dots');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const GAP = 23, RADIUS = 1.3, MAX_ALPHA = 0.3, BASE_ALPHA = 0.025;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const HOT_RADIUS = 110, HOT_DECAY = 1.1; // px of influence; seconds to cool down
    const hero = canvas.parentElement;
    let dots = [], w = 0, h = 0, last = performance.now();

    hero.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        for (const d of dots) {
            const dist = Math.hypot(d.x - mx, d.y - my);
            if (dist < HOT_RADIUS) d.heat = Math.max(d.heat, 1 - dist / HOT_RADIUS);
        }
    });

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.clientWidth; h = canvas.clientHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        dots = [];
        const cols = Math.ceil(w / GAP), rows = Math.ceil(h / GAP);
        const ox = (w - (cols - 1) * GAP) / 2;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
            dots.push({
                x: ox + c * GAP, y: GAP / 2 + r * GAP,
                phase: Math.random() * Math.PI * 2,
                speed: 0.25 + Math.random() * 0.5,   // rad/s → slow fade in/out (≈ 4–12s cycles)
                gate: Math.random(),                 // only some dots peak at a given time
                heat: 0                              // 0..1, raised by the mouse, decays over time
            });
        }
        draw(performance.now());
    }

    function draw(now) {
        const t = now / 1000, dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        ctx.clearRect(0, 0, w, h);
        for (const d of dots) {
            d.heat = Math.max(0, d.heat - dt / HOT_DECAY);
            let a = BASE_ALPHA;
            if (!reduce) {
                const s = Math.sin(t * d.speed + d.phase);
                // sharpen the wave so each dot is visible only part of the time
                const v = Math.max(0, s - 0.15 - d.gate * 0.35);
                a += Math.pow(v / 0.85, 1.5) * MAX_ALPHA;
            } else {
                a += d.gate * 0.2;
            }
            const hot = d.heat > 0;
            ctx.fillStyle = hot ? '#ec2b3c' : '#fff';
            ctx.globalAlpha = hot ? Math.min(1, a * (1 - d.heat) + d.heat) : a;
            ctx.beginPath();
            ctx.arc(d.x, d.y, RADIUS + d.heat * 0.9, 0, Math.PI * 2);
            ctx.fill();
        }
        if (!reduce) requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    if (!reduce) requestAnimationFrame(draw);
})();
