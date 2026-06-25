const sesion = JSON.parse(localStorage.getItem("sesion"));
if (!sesion || !sesion.activa) {
    window.location.href = "login.html";
}


const medicosPorEspecialidad = {
    "Medicina General": [
        { nombre: "Dr. Carlos Vega",      codigo: "MG-001" },
        { nombre: "Dra. Laura Pinto",     codigo: "MG-002" },
        { nombre: "Dr. Andrés Mora",      codigo: "MG-003" }
    ],
    "Pediatría": [
        { nombre: "Dra. Sofía Romero",   codigo: "PE-001" },
        { nombre: "Dr. Felipe Castro",   codigo: "PE-002" }
    ],
    
    "Traumatología": [
        { nombre: "Dr. Matías Fuentes",  codigo: "TR-001" },
        { nombre: "Dra. Camila Reyes",   codigo: "TR-002" }
    ],
    "Oftalmología": [
        { nombre: "Dr. Ignacio Leal",    codigo: "OF-001" }
    ],
    "Dermatología": [
        { nombre: "Dra. Beatriz Soto",   codigo: "DE-001" },
        { nombre: "Dr. Pablo Araya",     codigo: "DE-002" }
    ],
    "Ginecología": [
        { nombre: "Dra. Marcela Ibáñez", codigo: "GI-001" }
    ],
    
    
};

const selectEspecialidad = document.getElementById("especialidad");
const selectMedico       = document.getElementById("medico");

function cargarMedicos(especialidad) {
    
    selectMedico.innerHTML = "";

    if (!especialidad || !medicosPorEspecialidad[especialidad]) {
        selectMedico.innerHTML = `<option value="">Seleccione especialidad primero</option>`;
        return;
    }

    selectMedico.innerHTML = `<option value="">Seleccione un médico</option>`;

    const medicos = medicosPorEspecialidad[especialidad];
    medicos.forEach(medico => {
        const opcion = document.createElement("option");
        opcion.value = medico.nombre;
        opcion.textContent = `${medico.nombre} (${medico.codigo})`;
        selectMedico.appendChild(opcion);
    });
}


selectEspecialidad.addEventListener("change", () => {
    cargarMedicos(selectEspecialidad.value);
});



function validarNombre(nombre) {
    if (nombre === "") return "El nombre del paciente es obligatorio.";
    if (nombre.length < 3) return "El nombre debe tener al menos 3 caracteres.";
    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!regexNombre.test(nombre)) return "El nombre solo debe contener letras.";
    return "";
}

function validarRut(rut) {
    if (rut === "") return "El RUT es obligatorio.";
    // Formato básico: 1-2 dígitos, punto, 3 dígitos, punto, 3 dígitos, guión, dígito o K
    const regexRut = /^\d{1,2}\.\d{3}\.\d{3}-[\dkK]$/;
    if (!regexRut.test(rut)) return "El RUT debe tener el formato 12.345.678-9.";
    return "";
}

function validarTelefono(telefono) {
    if (telefono === "") return "El teléfono de contacto es obligatorio.";
    const regexTel = /^\+?[\d\s]{7,15}$/;
    if (!regexTel.test(telefono)) return "El teléfono ingresado no es válido.";
    return "";
}

function validarCorreo(correo) {
    if (correo === "") return "El correo electrónico es obligatorio.";
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) return "El correo electrónico no es válido.";
    return "";
}

function validarFecha(fecha) {
    if (fecha === "") return "Debe seleccionar una fecha para la cita.";
    const hoy  = new Date();
    hoy.setHours(0, 0, 0, 0);
    const seleccionada = new Date(fecha + "T00:00:00");
    if (seleccionada <= hoy) return "La fecha de la cita debe ser a partir de mañana.";
    // No agendar fines de semana
    const diaSemana = seleccionada.getDay();
    if (diaSemana === 0 || diaSemana === 6) return "No se pueden agendar citas los fines de semana.";
    return "";
}

function validarSelect(valor, mensaje) {
    return valor === "" ? mensaje : "";
}

function validarMotivo(motivo) {
    if (motivo.trim() === "") return "Debe indicar el motivo de la consulta.";
    if (motivo.trim().length < 10) return "El motivo debe tener al menos 10 caracteres.";
    return "";
}

function mostrarErrores(errores) {
    const contenedorErrores = document.getElementById("errores");
    if (errores.length === 0) {
        contenedorErrores.innerHTML = "";
        return;
    }
    contenedorErrores.innerHTML = `
        <ul>
            ${errores.map(e => `<li>${e}</li>`).join("")}
        </ul>
    `;
}

document.getElementById("btnReservar").addEventListener("click", () => {

    
    const nombrePaciente = document.getElementById("nombrePaciente").value.trim();
    const rut            = document.getElementById("rut").value.trim();
    const telefono       = document.getElementById("telefono").value.trim();
    const correo         = document.getElementById("correo").value.trim();
    const especialidad   = document.getElementById("especialidad").value;
    const medico         = document.getElementById("medico").value;
    const fechaCita      = document.getElementById("fechaCita").value;
    const horario        = document.getElementById("horario").value;
    const prevision      = document.getElementById("prevision").value;
    const motivo         = document.getElementById("motivo").value;

    
    let errores = [];

    
    const errNombre      = validarNombre(nombrePaciente);
    const errRut         = validarRut(rut);
    const errTelefono    = validarTelefono(telefono);
    const errCorreo      = validarCorreo(correo);
    const errEspecialidad = validarSelect(especialidad, "Debe seleccionar una especialidad.");
    const errMedico      = validarSelect(medico, "Debe seleccionar un médico.");
    const errFecha       = validarFecha(fechaCita);
    const errHorario     = validarSelect(horario, "Debe seleccionar un horario.");
    const errPrevision   = validarSelect(prevision, "Debe seleccionar su previsión.");
    const errMotivo      = validarMotivo(motivo);

    
    [errNombre, errRut, errTelefono, errCorreo,
     errEspecialidad, errMedico, errFecha,
     errHorario, errPrevision, errMotivo
    ].forEach(err => { if (err !== "") errores.push(err); });

    
    if (errores.length > 0) {
        mostrarErrores(errores);
        return;
    }

    
    mostrarErrores([]);

    
    const reserva = {
        nombrePaciente,
        rut,
        telefono,
        correo,
        especialidad,
        medico,
        fechaCita,
        horario,
        prevision,
        motivo: motivo.trim(),
        numeroReserva: generarNumeroReserva()
    };


    localStorage.setItem("reserva", JSON.stringify(reserva));
    window.location.href = "exito.html";
});


function generarNumeroReserva() {
    const prefijo  = "RES";
    const numero   = Math.floor(Math.random() * 90000) + 10000;
    const año      = new Date().getFullYear();
    return `${prefijo}-${año}-${numero}`;
}
