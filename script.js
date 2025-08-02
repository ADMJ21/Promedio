function calcularPromedio() {
    let suma = 0;
    let contador = 0;
    while (contador < 4) {
        let calificacion = parseFloat(prompt(`Ingresa la calificación #${contador + 1} (0-100):`));
        if (!isNaN(calificacion) && calificacion >= 0 && calificacion <= 100) {
            suma += calificacion;
            contador++;
        } else {
            alert("Por favor ingresa una calificación válida entre 0 y 100.");
        }
    }
    let promedio = suma / 4;
    let resultado = promedio > 61 ? "Aprobado" : "Reprobado";
    document.getElementById("resultado").textContent = `Promedio: ${promedio.toFixed(2)} - ${resultado}`;
}
