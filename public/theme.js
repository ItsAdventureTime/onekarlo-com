// Runs before the first paint: shows the controls that need scripts, and applies
// a saved theme so it never flashes.
document.documentElement.classList.add('js');
// A visit that starts at the top can skip the sections below it for a moment. One that
// starts further down, from a link or a reload, needs their real heights to land right.
const visit = performance.getEntriesByType('navigation')[0];
if (!location.hash && visit?.type === 'navigate') document.documentElement.classList.add('unread');
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch {
  // Storage can be blocked. The system theme still applies.
}
