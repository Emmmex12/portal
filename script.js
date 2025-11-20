const form = document.querySelector(".form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  window.location.href = "./after-login/index.html";
});

function togglePassword() {
  const pass = document.getElementById("password");
  const toggle = document.querySelector(".toggle-password");

  if (pass.type === "password") {
    pass.type = "text";
    toggle.textContent = "🙈"; // hide icon
  } else {
    pass.type = "password";
    toggle.textContent = "👁️"; // show icon
  }
}
