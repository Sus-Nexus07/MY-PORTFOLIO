/**
 * Application entry point (ES module).
 * Wires progressive enhancements without global namespace pollution.
 */

import { initContact } from './contact.js';
import { initNavSpy } from './nav.js';
import { initSpotlight } from './spotlight.js';
import { initScrollReveals } from './reveal.js';

function bootstrap() {
  initContact();
  initNavSpy();
  initSpotlight();
  initScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
