const sesion  = JSON.parse(localStorage.getItem("sesion"));
const reserva = JSON.parse(localStorage.getItem("reserva"));

if (!sesion || !sesion.activa) {
    window.location.href = "login.html";
}
if (!reserva) {
    window.location.href = "formulario.html";
}


function formatearFecha(fechaISO) {
    const [anio, mes, dia] = fechaISO.split("-");
    return `${dia}/${mes}/${anio}`;
}


function mostrarResumen(reserva) {
    document.getElementById("numeroReserva").textContent   = reserva.numeroReserva;
    document.getElementById("nombrePaciente").textContent  = reserva.nombrePaciente;
    document.getElementById("rutPaciente").textContent     = reserva.rut;
    document.getElementById("telefonoPaciente").textContent = reserva.telefono;
    document.getElementById("correopaciente").textContent  = reserva.correo;
    document.getElementById("previsionPaciente").textContent = reserva.prevision;
    document.getElementById("especialidadCita").textContent = reserva.especialidad;
    document.getElementById("medicoCita").textContent      = reserva.medico;
    document.getElementById("fechaCita").textContent       = formatearFecha(reserva.fechaCita);
    document.getElementById("horarioCita").textContent     = `${reserva.horario} hrs.`;
    document.getElementById("motivoCita").textContent      = reserva.motivo;
}


mostrarResumen(reserva);


document.getElementById("btnCerrarSesion").addEventListener("click", () => {
    localStorage.removeItem("sesion");
    localStorage.removeItem("reserva");
    window.location.href = "login.html";
});
