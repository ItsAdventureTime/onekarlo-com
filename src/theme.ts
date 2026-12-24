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
    if (root.dataset.theme) metas.forEach((meta) => (meta.content = theme === 'dark' ? '#2b4675' : '#14284b'));
  };

  button.addEventListener('click', () => {
    root.dataset.theme = now() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      // The choice still holds for this visit.
    }
    show();
  });
  system.addEventListener('change', show);
  button.hidden = false;
  show();
}
