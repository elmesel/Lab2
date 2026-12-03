const themeButtons = document.querySelectorAll('.theme-btn');
//const body = document.querySelector('body');
const body = document.body;
console.log(themeButtons);

// Go through all theme buttons and add event listener
themeButtons.forEach((themeButton) => {
  themeButton.addEventListener('click', function (event) {
    console.log(event.target);
    // console.log(event.target.getAttribute('data-category'));

    // Clear previous classes
    body.classList.remove('light-theme', 'dark-theme', 'blue-theme');

    // Get what theme is clicked
    clickedTheme = event.target.getAttribute('data-theme');
    console.log(clickedTheme);

    // Add new theme
    body.classList.add(clickedTheme);
  });
});
