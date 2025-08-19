
  document.addEventListener("DOMContentLoaded", () => {
    const inputs = document.querySelectorAll(".code-inputs input");

    inputs.forEach((input, index) => {
      input.addEventListener("keydown", (event) => {
        // Permitir borrar con Backspace
        if (event.key === "Backspace") {
          input.value = "";
          if (index > 0) inputs[index - 1].focus(); // retrocede al anterior
          return;
        }

        // Bloquear cualquier cosa que no sea número
        if (!/[0-9]/.test(event.key)) {
          event.preventDefault();
          return;
        }

        // Si ya tiene un número y se escribe otro, lo reemplaza
        input.value = "";

        // Mover al siguiente input después de ingresar un número
        setTimeout(() => {
          if (index < inputs.length - 1) {
            inputs[index + 1].focus();
          }
        }, 50);
      });
    });
  });
