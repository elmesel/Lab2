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
  });
});
