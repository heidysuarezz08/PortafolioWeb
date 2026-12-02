
document.addEventListener("DOMContentLoaded", function () {

    // 1. Seleccionar el titulo por su ID
    const titulo = document.getElementById("titulo");

    titulo.style.color = "#ffe0f0";


    // 2. Seleccionar los elementos por su clase
    const descripciones =
        document.getElementsByClassName("descripcion");

    for (let i = 0; i < descripciones.length; i++) {
        descripciones[i].style.lineHeight = "1.7";
    }


    // 3. Seleccionar todas las etiquetas de parrafo
    const parrafos = document.getElementsByTagName("p");

    for (let i = 0; i < parrafos.length; i++) {
        parrafos[i].style.letterSpacing = "0.2px";
    }


    // 4. Seleccionar el campo mediante el atributo name
    const opinion =
        document.getElementsByName("opinionShakira");

    opinion[0].style.border = "2px solid #e83e8c";


    // Interaccion del formulario
    const formulario = document.getElementById("formulario");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const cancion = opinion[0].value.trim();
        const resultado = document.getElementById("resultado");

        if (cancion === "") {
            resultado.textContent =
                "Por favor, escribe tu canción favorita.";
        } else {
            resultado.textContent =
                "¡Gracias! Tu canción favorita es: " + cancion;

            opinion[0].value = "";
        }
    });

});
