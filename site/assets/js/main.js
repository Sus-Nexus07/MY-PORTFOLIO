/**
 * Application entry point (ES module).
 * Phase 1 wires progressive email assembly and clipboard feedback.
 */

import { initContact } from './contact.js';

function bootstrap() {
  initContact();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
