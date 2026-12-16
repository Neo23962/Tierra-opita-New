
// SELECCIONAR TODOS LOS CARRUSELES

const carruseles = document.querySelectorAll(".carrusel");


carruseles.forEach((carrusel) => {

    const imagenes = carrusel.querySelector(".imagenes");
    const fotos = carrusel.querySelectorAll(".imagenes img");

    const anterior = carrusel.querySelector(".anterior");
    const siguiente = carrusel.querySelector(".siguiente");
    const indicadores = carrusel.querySelector(".indicadores");
    const pausa = carrusel.querySelector(".pausa");

    let indice = 0;
    let intervalo;
    let cursorDentro = false;

    let pausado = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // CREAR INDICADORES

    fotos.forEach((foto, i) => {

        const punto = document.createElement("button");

        punto.classList.add("punto");

        punto.setAttribute(
            "aria-label",
            `Mostrar imagen ${i + 1}`
        );

        punto.addEventListener("click", () => {

            mostrarImagen(i);
            iniciarAutomatico();

        });

        indicadores.appendChild(punto);

    });


    const puntos = carrusel.querySelectorAll(".punto");


    // MOSTRAR IMAGEN

    function mostrarImagen(numero) {

        indice = (numero + fotos.length) % fotos.length;

        imagenes.style.transform =
            `translateX(-${indice * 100}%)`;

        puntos.forEach((punto, i) => {

            punto.classList.toggle("activo", i === indice);

            punto.setAttribute("aria-pressed", i === indice);

        });

        fotos.forEach((foto, i) => {

            foto.setAttribute("aria-hidden", i !== indice);

        });

    }


    // IMAGEN ANTERIOR

    anterior.addEventListener("click", () => {

        mostrarImagen(indice - 1);
        iniciarAutomatico();

    });


    // IMAGEN SIGUIENTE

    siguiente.addEventListener("click", () => {

        mostrarImagen(indice + 1);
        iniciarAutomatico();

    });


    // REPRODUCCIÓN AUTOMÁTICA

    function iniciarAutomatico() {

        clearInterval(intervalo);

        if (!pausado && !cursorDentro) {

            intervalo = setInterval(() => {

                mostrarImagen(indice + 1);

            }, 5000);

        }

    }


    // PAUSAR Y REPRODUCIR

    function actualizarPausa() {

        pausa.textContent = pausado
            ? "Reproducir"
            : "Pausar";

    }

    pausa.addEventListener("click", () => {

        pausado = !pausado;

        actualizarPausa();
        iniciarAutomatico();

    });


    // DETENER AL PASAR EL CURSOR

    carrusel.addEventListener("mouseenter", () => {

        cursorDentro = true;
        clearInterval(intervalo);

    });

    carrusel.addEventListener("mouseleave", () => {

        cursorDentro = false;
        iniciarAutomatico();

    });


    // DESPLAZAMIENTO TÁCTIL

    let inicioX = 0;

    carrusel.addEventListener("touchstart", (evento) => {

        inicioX = evento.changedTouches[0].screenX;

    }, { passive: true });


    carrusel.addEventListener("touchend", (evento) => {

        const finalX = evento.changedTouches[0].screenX;

        if (inicioX - finalX > 50) {

            mostrarImagen(indice + 1);

        }

        if (finalX - inicioX > 50) {

            mostrarImagen(indice - 1);

        }

        iniciarAutomatico();

    }, { passive: true });


    // NAVEGACIÓN CON TECLADO

    carrusel.addEventListener("keydown", (evento) => {

        if (evento.key === "ArrowRight") {

            mostrarImagen(indice + 1);
            iniciarAutomatico();

        }

        if (evento.key === "ArrowLeft") {

            mostrarImagen(indice - 1);
            iniciarAutomatico();

        }

    });


    // INICIAR CARRUSEL

    mostrarImagen(0);
    actualizarPausa();
    iniciarAutomatico();

});
