/**
 * Light/dark theme controller.
 * Dark mode is the default; OS prefers-color-scheme applies only when no
 * explicit preference is stored in localStorage.
 */

const STORAGE_KEY = 'rpo-theme';

function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private mode / blocked cookies); keep session state.
  }
}

function getEffectiveTheme() {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === 'light' || explicit === 'dark') {
    return explicit;
  }
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

function syncToggleButton(button, theme) {
  if (!button) return;
  const isLight = theme === 'light';
  button.setAttribute('aria-pressed', String(isLight));
  button.setAttribute(
    'aria-label',
    isLight ? 'Switch to dark theme' : 'Switch to light theme'
  );
  button.textContent = isLight ? 'Theme: Light' : 'Theme: Dark';
}

export function initTheme(toggleButton) {
  const stored = readStoredTheme();
  if (stored) {
    document.documentElement.dataset.theme = stored;
  }

  if (toggleButton) {
    toggleButton.hidden = false;
    syncToggleButton(toggleButton, getEffectiveTheme());

    toggleButton.addEventListener('click', () => {
      const next = getEffectiveTheme() === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      writeStoredTheme(next);
      syncToggleButton(toggleButton, next);
    });
  }

  if (typeof window.matchMedia === 'function') {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const onSystemChange = () => {
      if (!readStoredTheme() && !document.documentElement.dataset.theme) {
        syncToggleButton(toggleButton, getEffectiveTheme());
      }
    };
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', onSystemChange);
    }
  }

  return {
    toggle() {
      const next = getEffectiveTheme() === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      writeStoredTheme(next);
      syncToggleButton(toggleButton, next);
      return next;
    },
    getTheme: getEffectiveTheme,
  };
}
