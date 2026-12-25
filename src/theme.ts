// Light and dark follow the system until the visitor picks one.
export function startTheme(): void {
  const button = document.querySelector<HTMLButtonElement>('#theme');
  if (!button) return;
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');

  const now = () => root.dataset.theme ?? (system.matches ? 'dark' : 'light');
  const show = () => {
    const theme = now();
    button.dataset.now = theme;
    button.setAttribute('aria-label', theme === 'dark' ? 'Use light mode' : 'Use dark mode');
    if (root.dataset.theme) metas.forEach((meta) => (meta.content = theme === 'dark' ? '#172b52' : '#d3e3f9'));
  };

  const change = () => {
    root.classList.add('swap');
    root.dataset.theme = now() === 'dark' ? 'light' : 'dark';
    void root.offsetWidth; // Settles the new colors before the transitions come back
    root.classList.remove('swap');
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      // The choice still holds for this visit.
    }
    show();
  };
  button.addEventListener('click', () => {
    if (!('startViewTransition' in document) || matchMedia('(prefers-reduced-motion: reduce)').matches) return change();
    // The new colors spread from the button. The stylesheet draws it.
    const at = button.getBoundingClientRect();
    root.style.setProperty('--from', `${at.top}px ${root.clientWidth - at.right}px ${innerHeight - at.bottom}px ${at.left}px`);
    // Turning the phone halfway stops the drawing. The colors have changed by then.
    document.startViewTransition(change).ready.catch(() => {});
  });
  system.addEventListener('change', show);
  show();
}
