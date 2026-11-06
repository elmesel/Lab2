const fnameInput = document.getElementById('fname');
const lnameInput = document.getElementById('lname');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const resetButton = document.getElementById('reset');
const sendButton = document.getElementById('submit');
const form = document.getElementById('contact-form');

// Validate name function
function validateName() {
  const nameRegex = /^[A-Za-z]+$/;

  return nameRegex.test(fnameInput.value);
}

//Added event listener to the form submit event
form.addEventListener('submit', function (event) {
  event.preventDefault();

  if (!validateName()) {
    alert('Please enter a valid first name, no numbers or special characters.');
    return;
  }

  alert('The form was submitted successfully!');
});
