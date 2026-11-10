const fnameInput = document.getElementById('fname');
const lnameInput = document.getElementById('lname');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const resetButton = document.getElementById('reset');
const sendButton = document.getElementById('submit');
const form = document.getElementById('contact-form');

// Validate either first or last name function
function validateName(name) {
  const nameRegex = /^[A-Za-z]+$/;
  return nameRegex.test(name);
}

// Validate email function
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate message function
function validateMessage(message) {
  if (message.length > 20) {
    return true;
  } else {
    return false;
  }
}

// Clear form function
function clearForm() {
  console.log(form);
  form.reset();
}

// Function to set error message and add invalid class to input element
const setErrorMessage = (inputElement, message) => {
  const pElement = inputElement.parentElement;
  const errorMessageElement = pElement.querySelector('.error-message');
  console.log('error');
  if (errorMessageElement) {
    errorMessageElement.textContent = message;
    errorMessageElement.style.visibility = 'visible';
  }
  inputElement.classList.add('invalid');
};

const setValid = (inputElement) => {
  const pElement = inputElement.parentElement;
  const errorMessageElement = pElement.querySelector('.error-message');
  if (errorMessageElement) {
    errorMessageElement.textContent = '';
    errorMessageElement.style.visibility = 'hidden';
  }
  inputElement.classList.remove('invalid');
};

// Added event listener to the form submit event
form.addEventListener('submit', function (event) {
  event.preventDefault();
  let isValid = true;

  if (!validateName(fnameInput.value)) {
    setErrorMessage(fnameInput, 'Please enter a valid first name, no numbers or special characters.');
    isValid = false;
  } else {
    setValid(fnameInput);
  }

  if (!validateName(lnameInput.value)) {
    setErrorMessage(lnameInput, 'Please enter a valid last name, no numbers or special characters.');
    isValid = false;
  } else {
    setValid(lnameInput);
  }

  if (!validateEmail(emailInput.value)) {
    setErrorMessage(emailInput, 'Please enter a valid email, must include @ and domain');
    isValid = false;
  } else {
    setValid(emailInput);
  }

  if (!validateMessage(messageInput.value)) {
    setErrorMessage(messageInput, 'Please enter a message of at least 20 characters');
    isValid = false;
  } else {
    setValid(messageInput);
  }

  if (!isValid) {
    return;
  }

  alert('The form was submitted successfully!');
  clearForm();
});
