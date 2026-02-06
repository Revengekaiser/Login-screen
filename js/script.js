const form = document.getElementById("loginForm");
const error = document.getElementById("error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email.includes("@")) {
    error.textContent = "Please enter a valid email.";
    return;
  }

  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return;
  }

  error.style.color = "#00ff99";
  error.textContent = "Login successful (demo)";
});
