function saveTheme(theme) {
  // Save theme in cookie (expires in 30 days)
  document.cookie = 'selectedTheme=' + theme + '; max-age=' + 60 * 60 * 24 * 30;
}
function loadTheme() {
  // Get theme from cookie
  const cookies = document.cookie.split(';');
  console.log(cookies);
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim();
    if (cookie.startsWith('selectedTheme=')) {
      const theme = cookie.substring('selectedTheme='.length);
      applyTheme(theme);
      return;
    }
  }
}

function applyTheme(theme) {
  console.log(theme);
  themeButtons.forEach((btn) => {
    btn.classList.remove('active');
  });

  const themeButtonClicked = document.querySelector(`.theme-btn[data-theme="${theme}"]`);
  console.log(themeButtonClicked);

  // Add active on the current button
  themeButtonClicked.classList.add('active');

  // Clear previous classes
  body.classList.remove('light-theme', 'dark-theme', 'blue-theme');

  // Add new theme
  body.classList.add(theme);
  saveTheme(theme);
}
// Load saved theme when page loads
window.addEventListener('load', function () {
  loadTheme();
});

const themeButtons = document.querySelectorAll('.theme-btn');
//const body = document.querySelector('body');
const body = document.body;
console.log(themeButtons);

// Go through all theme buttons and add event listener
themeButtons.forEach((themeButton) => {
  themeButton.addEventListener('click', function (event) {
    console.log(event.target);
    // console.log(event.target.getAttribute('data-category'));

    // Remove active from the previous button by removing on all
    themeButtons.forEach((btn) => {
      btn.classList.remove('active');
    });

    // Add active on the current button
    themeButton.classList.add('active');

    // Clear previous classes
    body.classList.remove('light-theme', 'dark-theme', 'blue-theme');

    // Get what theme is clicked
    clickedTheme = themeButton.getAttribute('data-theme');
    console.log(clickedTheme);

    // Add new theme
    body.classList.add(clickedTheme);
    saveTheme(clickedTheme);
  });
});
