/* PORTAFOLIO SOFÍA RÍOS | Interacciones mediante el DOM */

document.addEventListener("DOMContentLoaded", () => {
  // 1. CAMBIAR CONTENIDO: se modifica el texto de la biografía al pulsar el botón.
  const btnBio = document.querySelector("#btnBio");
  const textoBio = document.querySelector("#textoBio");

  if (btnBio && textoBio) {
    btnBio.addEventListener("click", () => {
      const textoAlternativo = textoBio.getAttribute("data-alternativo");
      textoBio.textContent = textoAlternativo;
      btnBio.textContent = "Información ampliada";
      btnBio.disabled = true;
    });
  }

  // 2. MODIFICAR ESTILOS CSS: las tarjetas cambian su apariencia al pasar el cursor.
  document.querySelectorAll(".card-clean").forEach((tarjeta) => {
    tarjeta.addEventListener("mouseover", () => {
      tarjeta.style.borderColor = "#d9a8b6";
      tarjeta.style.transform = "translateY(-4px)";
    });
    tarjeta.addEventListener("mouseout", () => {
      tarjeta.style.borderColor = "";
      tarjeta.style.transform = "";
    });
  });

  // 3. AGREGAR O QUITAR CLASES: al seleccionar una habilidad se alterna su resaltado.
  document.querySelectorAll(".skill-chip").forEach((habilidad) => {
    habilidad.addEventListener("click", () => {
      habilidad.classList.toggle("selected");
      habilidad.setAttribute("aria-pressed", habilidad.classList.contains("selected") ? "true" : "false");
    });
  });

  // 4. CONSULTAR Y MODIFICAR ATRIBUTOS: el menú indica cuál es la página actual.
  const paginaActual = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach((enlace) => {
    const destino = enlace.getAttribute("href");
    if (destino === paginaActual) {
      enlace.setAttribute("aria-current", "page");
      enlace.classList.add("active");
    } else {
      enlace.removeAttribute("aria-current");
    }
  });

  // 5. ESCUCHAR EVENTOS: se utilizan click, mouseover/mouseout y submit.
  const contactoForm = document.querySelector("#contactoForm");
  if (contactoForm) {
    contactoForm.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const nombre = document.querySelector("#nombre").value.trim();
      const mensajeAnterior = document.querySelector("#confirmacionContacto");

      // 6. CREAR, INSERTAR Y ELIMINAR ELEMENTOS DEL DOM.
      if (mensajeAnterior) mensajeAnterior.remove();

      const confirmacion = document.createElement("p");
      confirmacion.id = "confirmacionContacto";
      confirmacion.className = "small mt-3 mb-0 text-success";
      confirmacion.setAttribute("role", "status");
      confirmacion.textContent = `Gracias${nombre ? ", " + nombre : ""}. Tu mensaje de demostración está preparado.`;
      contactoForm.appendChild(confirmacion);
      contactoForm.reset();
    });
  }
});
