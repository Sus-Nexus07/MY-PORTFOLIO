/**
 * Email assembly and copy-to-clipboard interaction.
 * Keeps the raw email address out of static HTML while preserving
 * the visible [at] / [dot] fallback when JavaScript is disabled.
 * Wires both the hero/rail and #contact section controls uniformly.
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

function wireEmailGroup({ address, fallbackId, linkId, copyBtnId, statusId, showAddressOnLink }) {
  const fallbackEl = document.getElementById(fallbackId);
  const linkEl = document.getElementById(linkId);
  const copyBtn = document.getElementById(copyBtnId);
  const statusEl = document.getElementById(statusId);

  if (linkEl) {
    linkEl.href = `mailto:${address}`;
    linkEl.setAttribute('aria-label', `Send email to ${address}`);
    if (showAddressOnLink) {
      linkEl.textContent = address;
    }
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

  if (copyBtn) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', async () => {
      try {
        await copyTextSafely(address);
        announce(`Copied ${address} to clipboard.`);
      } catch {
        announce(`Clipboard unavailable — use ${address} directly.`);
      }
    });
  }
}

export function initContact() {
  const address = getEmailAddress();

  wireEmailGroup({
    address,
    fallbackId: 'email-fallback',
    linkId: 'email-link',
    copyBtnId: 'copy-email-btn',
    statusId: 'email-copy-status',
    showAddressOnLink: false,
  });

  wireEmailGroup({
    address,
    fallbackId: 'contact-email-fallback',
    linkId: 'contact-email-link',
    copyBtnId: 'contact-copy-btn',
    statusId: 'contact-copy-status',
    showAddressOnLink: true,
  });

  return { address };
}
