function saveTheme(theme) {
  // Save theme in cookie (expires in 30 days)
  document.cookie = 'selectedTheme=' + theme + '; max-age=' + 60 * 60 * 24 * 30;
}
function loadTheme() {
  // Get theme from cookie
  const cookies = document.cookie.split(';');
  //console.log(cookies);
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
  //console.log(theme);

  // Remove possibility of active on all buttons
  themeButtons.forEach((btn) => {
    btn.classList.remove('active');
  });

  // Get the themebutton element

  const themeButtonClicked = document.querySelector(`.theme-btn[data-theme="${theme}"]`);
  // console.log(themeButtonClicked);

  // Add active on the current button
  themeButtonClicked.classList.add('active');

  // Clear previous classes
  body.classList.remove('light-theme', 'dark-theme', 'blue-theme');

  // Add new theme
  body.classList.add(theme);
  saveTheme(theme);
}

// Load saved theme when page loads
// window.addEventListener('load', function () {
//   loadTheme();
// });

const themeButtons = document.querySelectorAll('.theme-btn');
//const body = document.querySelector('body');
const body = document.body;
//console.log(themeButtons);

// Go through all theme buttons and add event listener
themeButtons.forEach((themeButton) => {
  themeButton.addEventListener('click', function (event) {
    // Get what theme is clicked
    const clickedTheme = themeButton.getAttribute('data-theme');
    //console.log(clickedTheme);
    applyTheme(clickedTheme);
  });
});

// Removed the window.addEventListener to load theme immediately after HTML-structure has been read through to reduce
// risk of the standard theme showing if another one is saved in cookies, because window.addEventListener is executed
// after the whole page is loaded, however both works
loadTheme();
