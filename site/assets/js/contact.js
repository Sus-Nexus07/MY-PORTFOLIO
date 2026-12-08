/**
 * Email assembly and copy-to-clipboard interaction.
 * Keeps the raw email address out of static HTML while preserving
 * the visible [at] / [dot] fallback when JavaScript is disabled.
 */

const USER_PARTS = ['richie', 'obodo', '1738'];
const DOMAIN_PARTS = ['gmail', 'com'];

export function getEmailAddress() {
  return `${USER_PARTS.join('')}@${DOMAIN_PARTS.join('.')}`;
}

async function copyTextSafely(value) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    await navigator.clipboard.writeText(value);
    return true;
  }

  const area = document.createElement('textarea');
  area.value = value;
  area.setAttribute('readonly', '');
  area.className = 'sr-only';
  document.body.appendChild(area);
  area.select();

  let copied = false;
  try {
    copied = typeof document.execCommand === 'function' && document.execCommand('copy');
  } finally {
    document.body.removeChild(area);
  }

  if (!copied) {
    throw new Error('Clipboard unavailable');
  }
  return true;
}

export function initContact() {
  const address = getEmailAddress();
  const fallbackEl = document.getElementById('email-fallback');
  const linkEl = document.getElementById('email-link');
  const copyBtn = document.getElementById('copy-email-btn');
  const statusEl = document.getElementById('email-copy-status');

  if (linkEl) {
    linkEl.href = `mailto:${address}`;
    linkEl.setAttribute('aria-label', `Send email to ${address}`);
    linkEl.hidden = false;
  }

  if (fallbackEl && linkEl) {
    fallbackEl.hidden = true;
  }

  const announce = (message) => {
    if (statusEl) {
      statusEl.textContent = message;
    }
  };

  const copyEmail = async () => {
    try {
      await copyTextSafely(address);
      announce(`Copied ${address} to clipboard.`);
      return true;
    } catch {
      announce(`Clipboard unavailable — use ${address} directly.`);
      return false;
    }
  };

  if (copyBtn) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', () => {
      void copyEmail();
    });
  }

  return { copyEmail, address };
}
