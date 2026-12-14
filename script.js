

console.log("Portafolio de José Emilio cargado correctamente.");

const secciones = document.querySelectorAll("main section");
const enlaces = document.querySelectorAll("nav ul a");

window.addEventListener("scroll", () => {
    let actual = "";

    secciones.forEach(seccion => {
        const posicion = seccion.offsetTop - 150;

        if (window.scrollY >= posicion) {
            actual = seccion.getAttribute("id");
        }
    });

    enlaces.forEach(enlace => {
        enlace.style.color =
            enlace.getAttribute("href") === `#${actual}`
                ? "#38bdf8"
                : "";
    });
});
