(() => {
  const paletteKey = '/.__palette';
  // Material saves its palette on every docs page load, even when it only follows
  // the system. This flag marks a palette the visitor picked with a toggle.
  const chosenKey = 'mirotalk.themeChosen';
  const darkByDefault = document.documentElement.dataset.defaultTheme === 'dark';
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  const palettes = {
    light: { index: 0, color: { scheme: 'default', primary: 'blue', accent: 'light-blue' } },
    dark: { index: 1, color: { scheme: 'slate', primary: 'black', accent: 'dark-blue' } },
  };

  const savedTheme = () => {
    try {
      if (darkByDefault && !localStorage.getItem(chosenKey)) return null;
      const palette = JSON.parse(localStorage.getItem(paletteKey));
      return palette?.color?.scheme === 'slate' ? 'dark' : palette ? 'light' : null;
    } catch {
      return null;
    }
  };

  const defaultTheme = () => (darkByDefault || mediaQuery.matches ? 'dark' : 'light');

  const applyTheme = (theme = savedTheme() ?? defaultTheme()) => {
    document.documentElement.dataset.theme = theme;
    window.dispatchEvent(new CustomEvent('mirotalk-theme-change', { detail: { theme } }));
    return theme;
  };

  const setTheme = (theme) => {
    if (!(theme in palettes)) return applyTheme();
    localStorage.setItem(chosenKey, '1');
    localStorage.setItem(paletteKey, JSON.stringify(palettes[theme]));
    return applyTheme(theme);
  };

  window.MiroTalkTheme = Object.freeze({
    get: () => document.documentElement.dataset.theme,
    set: setTheme,
    toggle: () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'),
  });

  // Every page only needs an empty <button id="theme">; the icon shows the theme a click switches to.
  const icon = (paths) =>
    `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const toggleStates = {
    light: { label: 'Switch to dark theme', icon: icon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>') },
    dark: {
      label: 'Switch to light theme',
      icon: icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
    },
  };

  const mountToggle = () => {
    const button = document.getElementById('theme');
    if (!button) return;
    const render = () => {
      const state = toggleStates[window.MiroTalkTheme.get()];
      button.innerHTML = state.icon;
      button.title = state.label;
      button.setAttribute('aria-label', state.label);
    };
    button.addEventListener('click', () => window.MiroTalkTheme.toggle());
    window.addEventListener('mirotalk-theme-change', render);
    render();
  };

  applyTheme();
  document.addEventListener('DOMContentLoaded', mountToggle);
  mediaQuery.addEventListener('change', () => {
    if (!savedTheme()) applyTheme();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === paletteKey || event.key === chosenKey) applyTheme();
  });
})();