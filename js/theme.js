const themeButtons = document.querySelectorAll('.theme-btn');
console.log(themeButtons);

// Go through all theme buttons and add event listener
themeButtons.forEach((themeButton) => {
  themeButton.addEventListener('click', function (event) {
    // console.log(event.target);
    // console.log(event.target.getAttribute('data-category'));

    // Remove active from the previous button by removing on all
    themeButtons.forEach((btn) => {
      btn.classList.remove('active');
    });

    // Add active on the current button
    themeButton.classList.add('active');

    // Get what category is clicked
    clickedTheme = event.target.getAttribute('data-theme');
  });
});
