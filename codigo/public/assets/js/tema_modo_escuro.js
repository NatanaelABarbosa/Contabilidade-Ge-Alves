document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-bs-theme', theme); // faz o Bootstrap escurecer junto
    if (themeToggle) themeToggle.checked = theme === 'dark';
  }

  // sincroniza o botão com o tema já aplicado pelo snippet do <head>
  applyTheme(root.getAttribute('data-theme') || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('change', (e) => {
      const theme = e.target.checked ? 'dark' : 'light';
      applyTheme(theme);
      try { localStorage.setItem('theme', theme); } catch (err) {}
    });
  }
});
