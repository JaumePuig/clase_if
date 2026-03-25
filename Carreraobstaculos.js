// Crear elementos en la página
// Crear título
const titulo = document.createElement("h1");
titulo.textContent = "Carrera de obstáculos";
document.body.appendChild(titulo);

// Crear botón
const boton = document.createElement("button");
boton.id = "btnProbar";
boton.textContent = "Probar ejercicio";
document.body.appendChild(boton);

// Crear párrafo de resultado
const resultado = document.createElement("p");
resultado.id = "resultado";
document.body.appendChild(resultado);

// Función principal
function evaluarCarrera(acciones, pista) {
    let resultado = "";
    let superada = true;

    for (let i = 0; i < pista.length; i++) {
        let accion = acciones[i];
        let tramo = pista[i];

        if (accion === "run" && tramo === "_") {
            resultado += "_";
        } else if (accion === "jump" && tramo === "|") {
            resultado += "|";
        } else if (accion === "jump" && tramo === "_") {
            resultado += "x";
            superada = false;
        } else if (accion === "run" && tramo === "|") {
            resultado += "/";
            superada = false;
        }
    }

    return { superada, resultado };
}

// Función de prueba
function probar() {
    let acciones = ["run", "jump", "run", "jump", "run"];
    let pista = "_|_|_";

    let res = evaluarCarrera(acciones, pista);

    document.getElementById("resultado").innerText =
    "Pista: " + res.resultado + " | ¿Carrera superada? " + (res.superada ? "✅ Sí" : "❌ No");
}

// Evento del botón
document.getElementById("btnProbar").addEventListener("click", probar);