const fnameInput = document.getElementById('fname');
const lnameInput = document.getElementById('lname');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const resetButton = document.getElementById('clear');
const sendButton = document.getElementById('submit');
const form = document.getElementById('contact-form');
const characterCounter = document.getElementById('character-counter');
const alertBox = document.getElementById('custom-alert');

// Validate either first or last name function
function validateName(name) {
  const nameRegex = /^[A-Za-z]+$/;
  return nameRegex.test(name);
}

// Validate email function
function validateEmail(email) {
  const emailLowerCase = email.toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(emailLowerCase);
}

// Validate phone number function
function validatePhoneNumber(phone) {
  const phoneNumberRegex = /^\d*$/;
  return phoneNumberRegex.test(phone);
}

// Validate subject function
function validateSubject(subject) {
  if (subject !== '') {
    return true;
  } else {
    return false;
  }
}

// Validate message function
function validateMessage(message) {
  if (message.length >= 20) {
    return true;
  } else {
    return false;
  }
}

// Clear form function
function clearForm() {
  form.reset();
  characterCounter.textContent = '0/20 characters';
  characterCounter.style.color = 'var(--text-color)';

  // To get rid of border colors and errors
  const inputs = [fnameInput, lnameInput, emailInput, phoneInput, subjectInput, messageInput];
  inputs.forEach((input) => {
    clearError(input);
    input.classList.remove('valid');
  });
}

// Function to set error message and add invalid class to input element
const showError = (inputElement, message) => {
  const pElement = inputElement.parentElement;
  const errorMessageElement = pElement.querySelector('.error-message');
  //console.log('error');
  if (errorMessageElement) {
    errorMessageElement.textContent = message;
    errorMessageElement.classList.add('visible');
  }
  inputElement.classList.add('invalid');
  inputElement.classList.remove('valid');
};

const clearError = (inputElement, markValid = true) => {
  const pElement = inputElement.parentElement;
  const errorMessageElement = pElement.querySelector('.error-message');
  if (errorMessageElement) {
    errorMessageElement.textContent = '';
    errorMessageElement.classList.remove('visible');
  }
  inputElement.classList.remove('invalid');

  if (markValid) {
    inputElement.classList.add('valid');
  } else {
    inputElement.classList.remove('valid');
  }
};

// Added event listener to the clear button
resetButton.addEventListener('click', function (event) {
  event.preventDefault();
  clearForm();
});

// Added event listener to the text area for character counter
messageInput.addEventListener('input', function () {
  if (messageInput.value.length >= 20) {
    characterCounter.textContent = messageInput.value.length + '/20 characters';
    characterCounter.style.color = 'green';
  } else if (messageInput.value.length > 0 && messageInput.value.length < 20) {
    characterCounter.textContent = messageInput.value.length + '/20 characters';
    characterCounter.style.color = '#f94144';
  } else {
    characterCounter.textContent = messageInput.value.length + '/20 characters';

    characterCounter.style.color = 'var(--text-color)';
  }
});

// Added event listener to the form submit event
form.addEventListener('submit', function (event) {
  event.preventDefault();
  let isValid = true;

  if (!validateName(fnameInput.value)) {
    showError(fnameInput, 'Please enter a valid first name, no numbers or special characters');
    isValid = false;
  } else {
    clearError(fnameInput);
  }

  if (!validateName(lnameInput.value)) {
    showError(lnameInput, 'Please enter a valid last name, no numbers or special characters');
    isValid = false;
  } else {
    clearError(lnameInput);
  }

  if (!validateEmail(emailInput.value)) {
    showError(emailInput, 'Please enter a valid email, must include @ and domain');
    isValid = false;
  } else {
    clearError(emailInput);
  }

  if (!validatePhoneNumber(phoneInput.value)) {
    showError(phoneInput, 'Please enter a valid phone number using only numbers');
    isValid = false;
  } else {
    clearError(phoneInput, phoneInput.value != '');
  }

  if (!validateSubject(subjectInput.value)) {
    showError(subjectInput, 'Please select a subject');
    isValid = false;
  } else {
    clearError(subjectInput);
  }

  if (!validateMessage(messageInput.value)) {
    showError(messageInput, 'Please enter a message of at least 20 characters');
    isValid = false;
  } else {
    clearError(messageInput);
  }

  if (!isValid) {
    return;
  }

  //alert('Thank you ' + fnameInput.value + '! I will contact you soon!');
  alertBox.textContent = 'Thank you ' + fnameInput.value + '! I will contact you soon!';
  alertBox.classList.add('show');

  // Timeout on 3 seconds
  setTimeout(() => {
    alertBox.classList.remove('show');
  }, 3000);

  clearForm();
});
