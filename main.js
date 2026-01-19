// ARRAY de servicios disponibles
const servicios = [
    "Consulta general",
    "Control anual",
    "Vacunación",
    "Urgencias"
];

let turnos = [];
let continuar = true;

// FUNCIÓN 1: mostrar servicios
function mostrarServicios() {
    let mensaje = "Servicios disponibles:\n";

    for (let i = 0; i < servicios.length; i++) {
        mensaje += (i + 1) + " - " + servicios[i] + "\n";
    }

    return mensaje;
}

// FUNCIÓN 2: agregar turno
function agregarTurno(nombre, servicio) {
    const turno = {
        paciente: nombre,
        servicio: servicio
    };

    turnos.push(turno);
}

// FUNCIÓN 3: mostrar turnos
function mostrarTurnos() {
    let resumen = "Turnos asignados:\n";

    for (let i = 0; i < turnos.length; i++) {
        resumen += "Paciente: " + turnos[i].paciente + 
                " | Servicio: " + turnos[i].servicio + "\n";
    }

    return resumen;
}

// CICLO PRINCIPAL
while (continuar) {
    let nombrePaciente = prompt("Ingresá tu nombre:");

    let opcionServicio = Number(
        prompt(
            mostrarServicios() +
            "\nElegí un servicio ingresando el número:"
        )
    );

    // CONDICIONAL
    if (opcionServicio >= 1 && opcionServicio <= servicios.length) {
        let servicioElegido = servicios[opcionServicio - 1];
        agregarTurno(nombrePaciente, servicioElegido);
        alert("Turno asignado correctamente");
    } else {
        alert("Opción inválida");
    }

    continuar = confirm("¿Querés sacar otro turno?");
}

// RESULTADO FINAL
if (turnos.length > 0) {
    let resultadoFinal = mostrarTurnos();
    alert(resultadoFinal);
    console.log(resultadoFinal);
} else {
    alert("No se asignaron turnos");
}
