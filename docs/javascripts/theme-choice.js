// Lets the dark-by-default product pages (see product-theme.js) tell a theme picked
// with the docs toggle from the one Material saves automatically on page load.
document.addEventListener('change', (event) => {
  if (event.target.name !== '__palette') return;
  try {
    localStorage.setItem('mirotalk.themeChosen', '1');
  } catch {
    // Storage is blocked, so there is no choice to share.
  }
});
