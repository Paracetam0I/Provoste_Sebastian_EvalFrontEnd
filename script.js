// =============================================
// script.js - Evaluación de Desempeño Laboral
// =============================================

function calcularPromedioPonderado(puntajes, pesos) {
    let sumaPonderada = 0;

    for (let i = 0; i < puntajes.length; i++) {
        sumaPonderada += puntajes[i] * (pesos[i] / 100);
    }

    return sumaPonderada.toFixed(2);
}

// Función principal que se ejecuta al enviar el formulario
function manejarEnvio(evento) {
    evento.preventDefault();

    // ----- 1. Validar nombre del cliente (obligatorio) -----
    const nombreCliente = document.getElementById('clientName').value.trim();
    if (nombreCliente === '') {
        alert('El nombre del cliente es obligatorio.');
        return;
    }

    // ----- 2. Validar sucursal (obligatorio) -----
    const sucursal = document.getElementById('branch').value;
    if (sucursal === '') {
        alert('Debe seleccionar una sucursal.');
        return;
    }

    // ----- 3. Capturar puntajes y pesos -----
    const puntajePuntualidad = parseFloat(document.getElementById('score1').value);
    const pesoPuntualidad    = parseFloat(document.getElementById('weight1').value);

    const puntajeEquipo      = parseFloat(document.getElementById('score2').value);
    const pesoEquipo         = parseFloat(document.getElementById('weight2').value);

    const puntajeCalidad     = parseFloat(document.getElementById('score3').value);
    const pesoCalidad        = parseFloat(document.getElementById('weight3').value);

    const puntajeProductividad = parseFloat(document.getElementById('score4').value);
    const pesoProductividad    = parseFloat(document.getElementById('weight4').value);

    const puntajeIniciativa  = parseFloat(document.getElementById('score5').value);
    const pesoIniciativa     = parseFloat(document.getElementById('weight5').value);

    // Guardar en arreglos para validar y calcular
    const puntajes = [
        puntajePuntualidad,
        puntajeEquipo,
        puntajeCalidad,
        puntajeProductividad,
        puntajeIniciativa
    ];

    const pesos = [
        pesoPuntualidad,
        pesoEquipo,
        pesoCalidad,
        pesoProductividad,
        pesoIniciativa
    ];

    // ----- 4. Validar que todos los campos tengan valores numéricos válidos -----
    for (let i = 0; i < puntajes.length; i++) {
        if (isNaN(puntajes[i]) || isNaN(pesos[i])) {
            alert('Por favor complete todos los campos con valores numéricos válidos.');
            return;
        }

        // Validar que el puntaje esté entre 1 y 5
        if (puntajes[i] < 1 || puntajes[i] > 5) {
            alert('Los puntajes deben estar entre 1 y 5.');
            return;
        }

        // Validar que el peso esté entre 0 y 100
        if (pesos[i] < 0 || pesos[i] > 100) {
            alert('Los pesos deben ser porcentajes entre 0 y 100.');
            return;
        }
    }

    // ----- 5. Validar que la suma de los pesos sea exactamente 100% -----
    let sumaPesos = 0;
    for (let i = 0; i < pesos.length; i++) {
        sumaPesos += pesos[i];
    }

    if (Math.abs(sumaPesos - 100) > 0.01) {
        alert('La suma de los pesos debe ser 100%. Actualmente es: ' + sumaPesos.toFixed(1) + '%');
        document.getElementById('totalWeight').textContent = sumaPesos.toFixed(1) + ' %';
        return;
    } else {
        document.getElementById('totalWeight').textContent = '100 %';
    }

    // ----- 6. Calcular el resultado -----
    const resultadoFinal = calcularPromedioPonderado(puntajes, pesos);

    // ----- 7. Mostrar el resultado en pantalla -----
    let contenedorResultado = document.getElementById('resultadoEvaluacion');

    if (!contenedorResultado) {
        contenedorResultado = document.createElement('div');
        contenedorResultado.id = 'resultadoEvaluacion';
        contenedorResultado.style.marginTop = '1.5rem';
        contenedorResultado.style.padding = '1rem';
        contenedorResultado.style.backgroundColor = '#e8f4fd';
        contenedorResultado.style.borderRadius = '8px';
        contenedorResultado.style.textAlign = 'center';
        contenedorResultado.style.fontWeight = '600';
        contenedorResultado.style.fontSize = '1.1rem';
        document.querySelector('.evaluation-form').appendChild(contenedorResultado);
    }

    contenedorResultado.textContent = 'Resultado de la evaluación: ' + resultadoFinal + ' / 5';
}

// Conectar el formulario con la función cuando la página esté lista
document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('evaluationForm');
    formulario.addEventListener('submit', manejarEnvio);
});