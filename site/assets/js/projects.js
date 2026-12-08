/**
 * Progressive disclosure enhancements for native <details> blocks
 * inside the Projects section.
 */

export function initProjects() {
  const detailsList = Array.from(document.querySelectorAll('#projects details.project-details'));
  const toggleAllBtn = document.getElementById('projects-toggle-all');

  if (!toggleAllBtn || detailsList.length === 0) {
    return;
  }

  const syncButtonState = () => {
    const allOpen = detailsList.every((el) => el.open);
    toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
    toggleAllBtn.textContent = allOpen ? 'Collapse all notes' : 'Expand all notes';
  };

  toggleAllBtn.hidden = false;
  syncButtonState();

  toggleAllBtn.addEventListener('click', () => {
    const nextOpen = !detailsList.every((el) => el.open);
    detailsList.forEach((el) => {
      el.open = nextOpen;
    });
    syncButtonState();
  });

  detailsList.forEach((el) => {
    el.addEventListener('toggle', syncButtonState);
  });
}
