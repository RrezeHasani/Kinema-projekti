function zgjidh(butonat) {
  for (const buton of butonat) {
    buton.addEventListener("click", function () {
      for (const b of butonat) {
        b.classList.remove("active");
      }
      buton.classList.add("active");
    });
  }
}
