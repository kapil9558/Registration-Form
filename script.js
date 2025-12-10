const verifyBtn = document.getElementById("verifyBtn");
const emailInput = document.getElementById("email");
const form = document.getElementById("registerForm");

verifyBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();

  if (!email) {
    alert("Please enter your email first.");
    return;
  }

  // Dummy verification
  // Here you could call an API to send OTP etc.
  alert("Verification link sent to " + email);
});

form.addEventListener("submit", (e) )=> {
  e.preventDefault();

  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword")}
