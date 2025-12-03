const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Inputs
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  // Errors
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successMessage = document.getElementById("successMessage");

  // Reset
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Validation Nom
  if (name.value.trim() === "") {
    nameError.textContent = "Le nom est obligatoire.";
    isValid = false;
  }

  // Validation Email
  if (email.value.trim() === "") {
    emailError.textContent = "L'email est obligatoire.";
    isValid = false;
  } else if (!email.value.includes("@")) {
    emailError.textContent = "Email invalide.";
    isValid = false;
  }

  // Validation Message
  if (message.value.trim() === "") {
    messageError.textContent = "Le message est obligatoire.";
    isValid = false;
  }

  if (isValid) {
    successMessage.textContent = "Message envoyé avec succès !";
    form.reset();
  }
});
