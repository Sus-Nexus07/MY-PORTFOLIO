/**
 * Lightweight accessible Command Palette (Ctrl+K / Cmd+K + visible trigger).
 * Uses native <dialog>.showModal() plus `inert` on background landmarks
 * and constructs all list items via createElement and textContent.
 */

function buildCommands({ themeApi, contactApi }) {
  return [
    { group: 'Sections', label: 'Top / Hero', href: '#hero', keywords: 'home top hero overview' },
    { group: 'Sections', label: 'Projects & Case Studies', href: '#projects', keywords: 'projects work portfolio' },
    { group: 'Sections', label: 'Skills Matrix', href: '#skills', keywords: 'skills stack go python postgresql' },
    { group: 'Sections', label: 'About, Education & Training', href: '#about', keywords: 'about bio education degree training' },
    { group: 'Sections', label: 'Contact & Profiles', href: '#contact', keywords: 'contact email hire' },
    { group: 'Projects', label: '01 · PowerWatch (Yunnit)', href: '#proj-powerwatch', keywords: 'powerwatch yunnit go postgresql private' },
    { group: 'Projects', label: '02 · EduFlow', href: '#proj-eduflow', keywords: 'eduflow classroom railway go postgresql' },
    { group: 'Projects', label: '03 · Naija Stats API', href: '#proj-naijastats', keywords: 'naija stats football go rest api' },
    { group: 'Projects', label: '04 · ScholarVerify', href: '#proj-scholarverify', keywords: 'scholarverify midnight react vite' },
    { group: 'Projects', label: '05 · Open-Source (GrantFox)', href: '#proj-opensource', keywords: 'grantfox open source contributions' },
    { group: 'Projects', label: '06 · FlyRank / todo-crud-api', href: '#proj-flyrank', keywords: 'flyrank todo crud node express' },
    { group: 'Projects', label: '07 · Go Fundamentals', href: '#proj-gofundamentals', keywords: 'ascii-art go-reloaded fundamentals' },
    {
      group: 'Actions',
      label: 'Toggle Light / Dark Theme',
      keywords: 'theme dark light appearance mode',
      action: () => themeApi?.toggle(),
    },
    {
      group: 'Actions',
      label: 'Copy Email Address',
      keywords: 'copy email mail richieobodo1738',
      action: () => {
        void contactApi?.copyEmail();
      },
    },
    {
      group: 'External',
      label: 'GitHub Profile (Sus-Nexus07)',
      href: 'https://github.com/Sus-Nexus07',
      external: true,
      keywords: 'github code repositories',
    },
    {
      group: 'External',
      label: 'Naija Stats API Repository',
      href: 'https://github.com/Sus-Nexus07/naija-stats-api',
      external: true,
      keywords: 'github naija stats repo',
    },
    {
      group: 'External',
      label: 'LinkedIn Profile',
      href: 'https://www.linkedin.com/in/richard-obodo-9195723b4',
      external: true,
      keywords: 'linkedin resume network',
    },
    {
      group: 'External',
      label: 'X Profile (@Ricchgold1738)',
      href: 'https://x.com/Ricchgold1738',
      external: true,
      keywords: 'x twitter social',
    },
  ];
}

export function initCommandPalette({ themeApi, contactApi }) {
  const trigger = document.getElementById('palette-trigger');
  const dialog = document.getElementById('command-palette');
  const input = document.getElementById('palette-input');
  const list = document.getElementById('palette-list');
  const status = document.getElementById('palette-status');
  const closeBtn = document.getElementById('palette-close');

  if (!trigger || !dialog || !input || !list || typeof dialog.showModal !== 'function') {
    return;
  }

  const commands = buildCommands({ themeApi, contactApi });
  const backgroundRegions = Array.from(
    document.querySelectorAll('header, main, footer')
  );

  let filtered = commands.slice();
  let activeIndex = 0;
  let lastFocused = null;
  let restoreFocusOnClose = true;
  let itemNodes = [];

  trigger.hidden = false;

  const setBackgroundInert = (isInert) => {
    backgroundRegions.forEach((region) => {
      if ('inert' in region) {
        region.inert = isInert;
      }
    });
  };

  const closePalette = ({ restoreFocus = true } = {}) => {
    restoreFocusOnClose = restoreFocus;
    setBackgroundInert(false);
    if (dialog.open) {
      dialog.close();
    }
  };

  const activateCommand = (cmd) => {
    if (cmd.href && cmd.href.startsWith('#')) {
      closePalette({ restoreFocus: false });
      const target = document.querySelector(cmd.href);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
        if (!target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
        }
        target.focus({ preventScroll: true });
      }
      return;
    }

    closePalette({ restoreFocus: true });
    if (cmd.action) {
      cmd.action();
    }
  };

  const updateActiveHighlight = () => {
    itemNodes.forEach((node, idx) => {
      const active = idx === activeIndex;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-current', active ? 'true' : 'false');
      if (active) {
        node.scrollIntoView({ block: 'nearest' });
      }
    });
    if (status && filtered[activeIndex]) {
      status.textContent = `${filtered[activeIndex].label}, ${filtered[activeIndex].group}`;
    }
  };

  const renderList = (query) => {
    const q = query.trim().toLowerCase();
    filtered = q
      ? commands.filter(
          (cmd) =>
            cmd.label.toLowerCase().includes(q) ||
            cmd.group.toLowerCase().includes(q) ||
            cmd.keywords.toLowerCase().includes(q)
        )
      : commands.slice();

    activeIndex = 0;
    itemNodes = [];
    while (list.firstChild) {
      list.removeChild(list.firstChild);
    }

    if (status) {
      status.textContent =
        filtered.length === 0
          ? 'No matching commands found.'
          : `${filtered.length} command${filtered.length === 1 ? '' : 's'} available.`;
    }

    if (filtered.length === 0) {
      const emptyItem = document.createElement('li');
      emptyItem.className = 'cmd-empty';
      emptyItem.textContent = 'No matching sections, projects, or links.';
      list.appendChild(emptyItem);
      return;
    }

    filtered.forEach((cmd, idx) => {
      const li = document.createElement('li');
      let control;

      if (cmd.href) {
        control = document.createElement('a');
        control.href = cmd.href;
        if (cmd.external) {
          control.target = '_blank';
          control.rel = 'noopener noreferrer';
        }
        control.addEventListener('click', (event) => {
          if (cmd.external) {
            closePalette();
          } else {
            event.preventDefault();
            activateCommand(cmd);
          }
        });
      } else {
        control = document.createElement('button');
        control.type = 'button';
        control.addEventListener('click', () => {
          activateCommand(cmd);
        });
      }

      control.className = 'cmd-item';
      if (idx === 0) {
        control.classList.add('is-active');
        control.setAttribute('aria-current', 'true');
      } else {
        control.setAttribute('aria-current', 'false');
      }

      const labelSpan = document.createElement('span');
      labelSpan.className = 'cmd-item__label';
      labelSpan.textContent = cmd.label;

      const groupSpan = document.createElement('span');
      groupSpan.className = 'cmd-item__group';
      groupSpan.textContent = cmd.external ? `${cmd.group} ↗` : cmd.group;

      control.appendChild(labelSpan);
      control.appendChild(groupSpan);
      li.appendChild(control);
      list.appendChild(li);
      itemNodes.push(control);
    });
  };

  const openPalette = () => {
    if (dialog.open) return;
    const active = document.activeElement;
    const hasFocusableOpener =
      active instanceof HTMLElement &&
      active !== document.body &&
      active !== document.documentElement;
    lastFocused = hasFocusableOpener ? active : !trigger.hidden ? trigger : null;
    restoreFocusOnClose = true;
    input.value = '';
    renderList('');
    setBackgroundInert(true);
    dialog.showModal();
    input.focus();
  };

  trigger.addEventListener('click', openPalette);

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closePalette({ restoreFocus: true }));
  }

  dialog.addEventListener('close', () => {
    setBackgroundInert(false);
    const shouldRestore = restoreFocusOnClose;
    restoreFocusOnClose = true;
    if (
      shouldRestore &&
      lastFocused &&
      lastFocused !== document.body &&
      lastFocused !== document.documentElement &&
      typeof lastFocused.focus === 'function'
    ) {
      lastFocused.focus();
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closePalette();
    }
  });

  input.addEventListener('input', () => {
    renderList(input.value);
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePalette();
      return;
    }

    if (itemNodes.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      activeIndex = (activeIndex + 1) % itemNodes.length;
      updateActiveHighlight();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      activeIndex = (activeIndex - 1 + itemNodes.length) % itemNodes.length;
      updateActiveHighlight();
    } else if (event.key === 'Enter' && document.activeElement === input) {
      event.preventDefault();
      const targetControl = itemNodes[activeIndex];
      if (targetControl) {
        targetControl.click();
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) {
        closePalette();
      } else {
        openPalette();
      }
    }
  });
}
