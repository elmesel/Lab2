const fnameInput = document.getElementById('fname');
const lnameInput = document.getElementById('lname');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const resetButton = document.getElementById('reset');
const sendButton = document.getElementById('submit');

function myFunction(event) {
  console.log('hej');
}
resetButton.addEventListener('click', myFunction);
