/**
 * Application entry point (ES module).
 * Wires progressive enhancements safely without polluting global scope.
 */

import { initTheme } from './theme.js';
import { initHeroTrace } from './trace.js';
import { initScrollReveals } from './reveal.js';
import { initProjects } from './projects.js';
import { initContact } from './contact.js';
import { initCommandPalette } from './palette.js';

function bootstrap() {
  const controlsWrap = document.querySelector('[data-js-controls]');
  if (controlsWrap) {
    controlsWrap.hidden = false;
  }

  const themeApi = initTheme(document.getElementById('theme-toggle'));
  initHeroTrace(document.querySelector('.trace-panel'));
  initScrollReveals();
  initProjects();
  const contactApi = initContact();
  initCommandPalette({ themeApi, contactApi });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
