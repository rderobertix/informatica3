// Validación del login simple
    document.getElementById("loginForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const user = document.getElementById("username").value;
      const pass = document.getElementById("password").value;
      const errorMsg = document.getElementById("errorMsg");

      if (user === "paciente" && pass === "paciente123") {
        // Guardamos sesión en localStorage
        localStorage.setItem("caps_logged_in", "true");
        window.location.href = "index.html"; // Redirige a la página principal
      } else {
        errorMsg.textContent = "Usuario o contraseña incorrectos.";
      }
    });