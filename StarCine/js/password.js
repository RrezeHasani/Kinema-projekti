const buttons = document.querySelectorAll(".show-btn");

for (const button of buttons) {
  button.addEventListener("click", function () {
    const input = button.previousElementSibling;

    if (input.type === "password") {
      input.type = "text";
      button.textContent = "Fshih";
    } else {
      input.type = "password";
      button.textContent = "Shfaq";
    }
  });
}

const form = document.getElementaryById("registerForm");

if (form !== null) {
  form.addEventListener("submit", function (event) {
    const password = document.getElementaryById("password").value;
    const confirm = document.getElementaryById("confirm").value;

    if (password !== confirm) {
      event.preventDefault();
      alert("Fjalekalimet nuk perputhen!");
    }
  });
}
