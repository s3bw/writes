// Floating navigation triangles: joined up and small while scrolling down, open while scrolling up
document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('.scroll-nav');
    if (!nav) return;

    const THRESHOLD = 8; // ignore tiny finger jitters
    const root = document.documentElement;

    // Clamped, so the iOS bounce at either end doesn't count as scrolling
    function position() {
        const max = Math.max(0, root.scrollHeight - window.innerHeight);
        return Math.min(Math.max(window.scrollY, 0), max);
    }

    let last = position();

    window.addEventListener('scroll', function() {
        const y = position();
        if (y > 0 && Math.abs(y - last) < THRESHOLD) return;
        nav.classList.toggle('compact', y > last && y > 0);
        last = y;
    }, { passive: true });

    // Tapping the joined-up shape opens it; only then can each triangle be tapped
    nav.addEventListener('click', function(e) {
        if (e.target === nav) nav.classList.remove('compact');
    });

    nav.querySelector('.scroll-nav-top').addEventListener('click', function() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
});
