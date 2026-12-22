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

  applyTheme();
  mediaQuery.addEventListener('change', () => {
    if (!savedTheme()) applyTheme();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === paletteKey || event.key === chosenKey) applyTheme();
  });
})();