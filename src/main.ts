import { startTheme } from './theme';
import { startReveal } from './reveal';
import { startStory } from './story';
import { startTrace, startMatch, startRule, startSeat, startDetails, startPictures, startNav, startJump, startStrip } from './small';
import { startMail } from './mail';

startTheme();
startReveal();
startStory();
startTrace();
startMatch();
startRule();
startSeat();
startDetails();
startPictures();
startMail();
startNav();
startJump();
startStrip();

// The sections below the opening are skipped at first, so it shows up sooner. Each is then
// drawn in a spare moment, before anyone scrolls that far.
const spare = window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 60));
const rest = [...document.querySelectorAll<HTMLElement>('.band:not(#top)')];
function draw(): void {
  const band = rest.shift();
  if (!band) return;
  band.style.contentVisibility = 'visible';
  spare(draw);
}
addEventListener('load', () => spare(draw));
// A tap on a menu link can come first, and it needs the real heights too
addEventListener('click', () => document.documentElement.classList.remove('unread'), { capture: true, once: true });
