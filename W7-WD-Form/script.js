// script.js file
const form = document.getElementById("userForm");
const thankYouMessage = document.getElementById("thankYouMessage");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const fname = document.getElementById("fname").value.trim();
  const email = document.getElementById("email").value.trim();
// Validating the form inputs
  if (fname === "" || email === "") {
    alert("Please fill out all fields.");
    return;
  }
//
  if (fname.length > 10) {
    alert("The name may have no more than 10 characters.");
    return;
  }
//
  if (email.indexOf("@") === -1) {
    alert("Not a valid e-mail!");
    return;
  }
// Displaying thank you message upon successful submission
  form.style.display = "none";// Hiding the form after submission
  thankYouMessage.innerHTML = `
    Thank you for your details, <strong>${fname}</strong>.<br>
    We will be in touch via <strong>${email}</strong> shortly.
  `;
  thankYouMessage.style.display = "block";
});
