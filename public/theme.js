// Runs before the first paint: shows the controls that need scripts, and applies
// a saved theme so it never flashes.
document.documentElement.classList.add('js');
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch {
  // Storage can be blocked. The system theme still applies.
}
