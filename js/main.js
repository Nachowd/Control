document.addEventListener("DOMContentLoaded", () => {
  AOS.init();

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("📨 Mensaje enviado correctamente. Gracias por contactarse con la Policía de La Pampa - UR IV.");
      form.reset();
    });
  }
});
