let contadorErrores = 0;
let solucion = "platano";
document.getElementById("solucion").focus();

function comprobar() {
    let prueba = document.getElementById("solucion").value.toLowerCase();
    return prueba === solucion;
}


function controladorErrores() {
    let inputSolucion = document.getElementById("solucion");
    let parrafoFinal = document.getElementById("final");
    if (contadorErrores >= 3) {
        return;
    }

    if (comprobar()) {

        parrafoFinal.innerText = "La palabra adivinada era: " + solucion;
        inputSolucion.disabled = true;
        document.getElementById("prueba").disabled = true;
    } else {

        contadorErrores++;
        parrafoFinal.innerText = "Incorrecto. Llevas " + contadorErrores + ".";


        if (contadorErrores >= 3) {
            parrafoFinal.innerText = "Has fallado 3 veces.";
            inputSolucion.disabled = true;
            document.getElementById("prueba").disabled = true;
            document.getElementById("repetir").disabled = false;
        }
    }
    inputSolucion.value = "";
}


function reiniciarJuego() {
    contadorErrores = 0;
    document.getElementById("final").innerText = "Intenta adivinar de nuevo. Tienes 3 oportunidades. ";
    document.getElementById("solucion").value = "";
    document.getElementById("solucion").disabled = false;
    document.getElementById("prueba").disabled = false;
    document.getElementById("repetir").disabled = true;
}