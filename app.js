// -------------------------------------
// Gestión de pestañas (NO MODIFICAR)
// -------------------------------------

const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");

for (const button of tabButtons) {
    button.addEventListener("click", function () {
        const targetId = button.dataset.tab;

        for (const tabButton of tabButtons) {
            tabButton.classList.remove("active");
        }

        for (const panel of panels) {
            panel.classList.remove("active");
        }

        button.classList.add("active");
        document.getElementById(targetId).classList.add("active");
    });
}

// -------------------------------------
// 1. Adivina el número
// -------------------------------------

// TODO: Variables del juego
function getRandomInt(min, max) {
  return Math.floor(Math.random());
}
let numero = [];
function incrementar() {
    contador++;
}
// TODO: Funciones del juego

function inputNumero() {
    if (true) {
        inputNumero < numero;
        console.log("Numero muy pequeño");
    }else {
        inputNumero > numero ;
        console.log("Numero muy grande");
    }
    inputNumero = numero;
    console.log("Correcto");
}

//Intentos realizados
let acciones = 0;
function intentosNumero() {
    if (btnComprobarNumero) {
        acciones ++;
    }
}



// TODO: Eventos del juego


// -------------------------------------
// 2. Siete y medio
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego


// -------------------------------------
// 3. Piedra, papel o tijera
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego