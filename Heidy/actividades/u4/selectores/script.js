
const titulo = document.getElementById("titulo");
const boton = document.getElementById("botonInfo");
const mensaje = document.getElementById("mensaje");

// getElementById: cambia el título y muestra más información.
boton.addEventListener("click", function () {
    titulo.textContent = "Descubre a Mac DeMarco";

    const descripcion = document.querySelector(".descripcion");
    descripcion.textContent =
        "Su música mezcla indie rock, melodías suaves y un estilo relajado. " +
        "Entre sus álbumes destacan 2, Salad Days y This Old Dog.";

    // getElementsByTagName: cambia el color de los párrafos.
    const parrafos = document.getElementsByTagName("p");

    for (let i = 0; i < parrafos.length; i++) {
        parrafos[i].style.color = "#526c48";
    }
});

// getElementsByClassName: resalta una tarjeta al hacer clic.
const tarjetas = document.getElementsByClassName("cancion");

for (let i = 0; i < tarjetas.length; i++) {
    tarjetas[i].addEventListener("click", function () {
        this.classList.toggle("seleccionada");
    });
}

// getElementsByName: muestra la canción favorita.
const opciones = document.getElementsByName("favorita");

for (let i = 0; i < opciones.length; i++) {
    opciones[i].addEventListener("change", function () {
        mensaje.textContent = "Tu favorita es: " + this.value;
    });
}
