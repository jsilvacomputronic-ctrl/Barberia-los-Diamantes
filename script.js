/* ==========================================
   BARBERÍA LOS DIAMANTES - SCRIPT.JS
========================================== */

// Obtener las citas guardadas
let citas = JSON.parse(localStorage.getItem("citas")) || [];

// Elementos del DOM
const formulario = document.getElementById("formulario");
const listaCitas = document.getElementById("listaCitas");

/* ==========================================
   ELIMINAR CITAS VENCIDAS AUTOMÁTICAMENTE
========================================== */
function limpiarCitasVencidas() {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    citas = citas.filter(cita => {
        // Evita desfases horariales interpretando la fecha manualmente
        const partes = cita.fecha.split("-");
        const fechaCita = new Date(partes[0], partes[1] - 1, partes[2]);
        fechaCita.setHours(0, 0, 0, 0);

        // Mantiene citas de hoy y de días posteriores
        return fechaCita >= hoy;
    });

    localStorage.setItem("citas", JSON.stringify(citas));
}

/* ==========================================
   ELIMINAR CITA MANUALMENTE
========================================== */
function eliminarCita(index) {
    if (confirm("¿Estás seguro de que deseas cancelar esta cita?")) {
        citas.splice(index, 1);
        localStorage.setItem("citas", JSON.stringify(citas));
        mostrarCitas();
    }
}

/* ==========================================
   MOSTRAR CITAS
========================================== */
function mostrarCitas() {
    limpiarCitasVencidas();
    listaCitas.innerHTML = "";

    if (citas.length === 0) {
        listaCitas.innerHTML = `
            <div class="cita">
                <h3>No hay citas registradas</h3>
                <p>Las citas aparecerán aquí.</p>
            </div>
        `;
        return;
    }

    citas.forEach((cita, index) => {
        listaCitas.innerHTML += `
            <div class="cita">
                <h3>${cita.nombre}</h3>
                <p><strong>Barbero:</strong> ${cita.barbero}</p>
                <p><strong>Fecha:</strong> ${formatearFecha(cita.fecha)}</p>
                <p><strong>Hora:</strong> ${cita.hora}</p>
                <button onclick="eliminarCita(${index})" class="btn-eliminar">
                    Cancelar Cita
                </button>
            </div>
        `;
    });
}

/* ==========================================
   FORMATEAR FECHA
========================================== */
function formatearFecha(fecha) {
    const partes = fecha.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

/* ==========================================
   REGISTRAR CITA
========================================== */
formulario.addEventListener("submit", function(e) {
    e.preventDefault();
    limpiarCitasVencidas();

    const nombre = document.getElementById("nombre").value.trim();
    const barbero = document.getElementById("barbero").value;
    const fecha = document.getElementById("fecha").value; 
    const hora = document.getElementById("hora").value;

    /* Validar campos vacíos */
    if (nombre === "" || barbero === "" || fecha === "" || hora === "") {
        alert("Complete todos los campos.");
        return;
    }

    /* Validar que no sea fecha pasada */
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const partesFecha = fecha.split("-");
    const fechaSeleccionada = new Date(partesFecha[0], partesFecha[1] - 1, partesFecha[2]);
    fechaSeleccionada.setHours(0, 0, 0, 0);

    if (fechaSeleccionada < hoy) {
        alert("No puede registrar citas en fechas pasadas.");
        return;
    }

    /* Validar horario duplicado para el mismo barbero */
    const citaExistente = citas.some(cita =>
        cita.barbero === barbero &&
        cita.fecha === fecha &&
        cita.hora === hora
    );

    if (citaExistente) {
        alert("Ese horario ya está ocupado con ese barbero. Seleccione otra opción.");
        return;
    }

    /* Guardar nueva cita */
    const nuevaCita = {
        nombre,
        barbero,
        fecha,
        hora
    };

    citas.push(nuevaCita);
    localStorage.setItem("citas", JSON.stringify(citas));

    alert("Cita registrada correctamente.");
    formulario.reset();
    mostrarCitas();
});

/* ==========================================
   MOSTRAR CITAS AL INICIAR
========================================== */
mostrarCitas();