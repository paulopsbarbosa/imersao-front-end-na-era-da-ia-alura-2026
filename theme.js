document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const storageKey = 'site-theme';

    function setTheme(theme) {
        root.setAttribute('data-theme', theme);
        if (toggle) {
            toggle.setAttribute('aria-pressed', theme === 'light');
            toggle.textContent = theme === 'light' ? '☀️' : '🌙';
        }
    }

    const saved = localStorage.getItem(storageKey);
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const initial = saved || (prefersLight ? 'light' : 'dark');
    setTheme(initial);

    // single toggle button: alterna entre 'light' e 'dark'
    if (toggle) {
        toggle.addEventListener('click', () => {
            const current = root.getAttribute('data-theme');
            const next = current === 'light' ? 'dark' : 'light';
            setTheme(next);
            localStorage.setItem(storageKey, next);
        });
    }
});
