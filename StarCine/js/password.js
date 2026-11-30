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
