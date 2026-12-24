const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Choose a lot and see where it went.
export function startTrace(): void {
  const trace = document.querySelector<HTMLElement>('#trace');
  const buttons = trace?.querySelectorAll<HTMLButtonElement>('button[data-lot]');
  buttons?.forEach((button) =>
    button.addEventListener('click', () => {
      trace!.dataset.lot = button.dataset.lot;
      buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    }),
  );
}

// Try the payment rule from the code review.
export function startRule(): void {
  const approved = document.querySelector<HTMLButtonElement>('#r-approved');
  const received = document.querySelector<HTMLButtonElement>('#r-received');
  const result = document.querySelector<HTMLElement>('#result');
  if (!approved || !received || !result) return;
  const on = (button: HTMLButtonElement) => button.getAttribute('aria-pressed') === 'true';
  for (const button of [approved, received]) {
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', String(!on(button)));
      const ok = on(approved) && on(received);
      result.dataset.ok = String(ok);
      result.textContent = ok
        ? 'Payment allowed: approved, and the goods are here.'
        : on(approved)
          ? 'Payment blocked: the goods haven’t arrived.'
          : 'Payment blocked: nobody has approved the order.';
    });
  }
}

// Opening a system’s details clears a wall of blocks off its text.
export function startBlocks(): void {
  document.querySelectorAll<HTMLDetailsElement>('.sys details').forEach((details) => {
    details.addEventListener('toggle', () => {
      const text = details.querySelector<HTMLElement>('.det');
      if (!details.open || !text || calm.matches) return;
      text.querySelector('.blocks')?.remove();
      const columns = Math.max(8, Math.round(text.clientWidth / 64));
      const rows = Math.max(3, Math.round(text.clientHeight / 34));
      const wall = document.createElement('div');
      wall.className = 'blocks';
      wall.setAttribute('aria-hidden', 'true');
      wall.style.gridTemplate = `repeat(${rows}, 1fr) / repeat(${columns}, 1fr)`;
      for (let i = 0; i < columns * rows; i++) {
        const block = document.createElement('i');
        wall.append(block);
        const delay = (i % columns) * 14 + Math.random() * 140;
        block.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(0.4)' }], { duration: 170, delay, fill: 'both' });
      }
      text.append(wall);
      setTimeout(() => wall.remove(), 14 * columns + 330);
    });
  });
}

// The five small pictures play when they come into view, and again when pointed at.
export function startPictures(): void {
  if (calm.matches || !('IntersectionObserver' in window)) return;
  const watch = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.target.classList.toggle('play', entry.isIntersecting)),
    { threshold: 0.6 },
  );
  document.querySelectorAll<HTMLElement>('.pic').forEach((picture) => {
    watch.observe(picture);
    picture.addEventListener('pointerenter', (event) => {
      const running = picture.getAnimations({ subtree: true }).some((a) => a.playState === 'running');
      if (event.pointerType !== 'mouse' || running) return;
      picture.classList.remove('play');
      void picture.offsetWidth; // Restarts the animations
      picture.classList.add('play');
    });
  });
}

// The address is only put together after a real click or key press, so programs that
// collect addresses from pages find nothing.
const ADDRESS = [94, 65, 65, 83, 125, 45, 41, 41, 58, 55, 41, 12, 10, 68, 12, 27, 20];
export function startMail(): void {
  const holder = document.querySelector<HTMLElement>('#mail');
  holder?.querySelector('button')?.addEventListener('click', (event) => {
    if (!event.isTrusted) return;
    const address = String.fromCharCode(...ADDRESS.map((code, i) => code ^ (41 + i * 5)));
    const link = document.createElement('a');
    link.className = 'link';
    link.href = `mailto:${address}`;
    link.textContent = address;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'link';
    copy.textContent = 'Copy';
    copy.addEventListener('click', () =>
      navigator.clipboard.writeText(address).then(
        () => (copy.textContent = 'Copied'),
        () => (copy.textContent = 'Select it to copy'),
      ),
    );
    const status = document.createElement('span');
    status.setAttribute('role', 'status');
    status.append(copy);
    holder.replaceChildren(link, status);
    link.focus();
  });
}

// Mark the section being read in the menu bar.
export function startNav(): void {
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('.menubar nav a').forEach((link) => links.set(link.hash.slice(1), link));
  const watch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = links.get(entry.target.id);
        if (entry.isIntersecting) link?.setAttribute('aria-current', 'true');
        else link?.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) watch.observe(section);
  });
}
