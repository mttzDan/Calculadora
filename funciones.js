// -------------------------------
// Funciones matemáticas (Regla de Oro aplicada)
// -------------------------------

function sumar(a, b) {
    return parseFloat(a) + parseFloat(b);
}

function restar(a, b) {
    return parseFloat(a) - parseFloat(b);
}

function multiplicar(a, b) {
    return parseFloat(a) * parseFloat(b);
}

function dividir(a, b) {
    return parseFloat(a) / parseFloat(b);
}

// -------------------------------
// Código UI: usa las funciones y muestra los resultados
// -------------------------------

document.addEventListener("DOMContentLoaded", function () {
    const inputA = document.getElementById("inputA");
    const inputB = document.getElementById("inputB");
    const resultValue = document.getElementById("resultValue");
    const errorMsg = document.getElementById("errorMsg");
    const buttons = document.querySelectorAll(".op");
    const btnClear = document.getElementById("btnClear");
    const form = document.getElementById("calcForm");

    function clearError() {
        errorMsg.textContent = "";
    }

    function showResult(value) {
        resultValue.textContent = value;
    }

    function handleOperation(opName) {
        clearError();

        const valA = inputA.value.trim();
        const valB = inputB.value.trim();

        // Validación básica — mostramos mensaje si alguna entrada no es numérica
        const aNum = parseFloat(valA);
        const bNum = parseFloat(valB);

        if (valA === "" || valB === "") {
            errorMsg.textContent = "Por favor ingresa ambos números.";
            showResult("—");
            return;
        }

        if (Number.isNaN(aNum) || Number.isNaN(bNum)) {
            errorMsg.textContent = "Entrada no válida. Usa solo números (ej. 3.5).";
            showResult("—");
            return;
        }

        // Evitar dividir por 0 en la UI
        if (opName === "dividir" && bNum === 0) {
            errorMsg.textContent = "Error: División por cero no permitida.";
            showResult("—");
            return;
        }

        // Llamamos las funciones (ellas ya usan parseFloat internamente y retornan el número crudo)
        let resultado;
        switch (opName) {
            case "sumar":
                resultado = sumar(valA, valB);
                break;
            case "restar":
                resultado = restar(valA, valB);
                break;
            case "multiplicar":
                resultado = multiplicar(valA, valB);
                break;
            case "dividir":
                resultado = dividir(valA, valB);
                break;
            default:
                resultado = NaN;
        }

        // Mostrar con formato limpio (si es entero mostrar sin decimales innecesarios)
        if (Number.isFinite(resultado)) {
            // Quitar .0 innecesario
            const display = Number.isInteger(resultado) ? resultado.toString() : resultado.toString();
            showResult(display);
        } else {
            showResult("—");
            errorMsg.textContent = "Resultado inválido.";
        }
    }

    // Eventos para botones de operación
    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const op = btn.getAttribute("data-op");
            handleOperation(op);
        });
    });

    // Limpiar inputs y resultado
    btnClear.addEventListener("click", () => {
        inputA.value = "";
        inputB.value = "";
        showResult("—");
        clearError();
        inputA.focus();
    });

    // Soporte para Enter: si el usuario presiona Enter en alguno de los inputs,
    // se ejecutará la operación de suma por defecto (útil para pruebas rápidas).
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleOperation("sumar");
    });

    // Atajo de teclado: Ctrl+Enter para sumar, Alt+Enter para restar
    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
            handleOperation("sumar");
        } else if (e.altKey && e.key === "Enter") {
            handleOperation("restar");
        }
    });
});
