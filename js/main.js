// Selección de elementos del DOM
const medicoForm = document.getElementById('medicoForm');
const idMedicoInput = document.getElementById('idMedico');
const identificacionInput = document.getElementById('identificacion');
const nombresInput = document.getElementById('nombres');
const telefonoInput = document.getElementById('telefono');
const correoInput = document.getElementById('correo');
const tablaMedicosBody = document.getElementById('tablaMedicosBody');

const apiUrl = 'http://localhost:3000/medicos'; // Cambia esto por la URL real de tu API

// Cargar médicos y mostrarlos en la tabla
function cargarMedicos() {
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        tablaMedicosBody.innerHTML = '';
        data.forEach(medico => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${medico.idMedico}</td>
                <td>${medico.identificacion}</td>
                <td>${medico.nombres}</td>
                <td>${medico.telefono}</td>
                <td>${medico.correo}</td>
                <td>
                    <button class="edit-btn" onclick="editarMedico('${medico.idMedico}')">Editar</button>
                    <button class="delete-btn" onclick="eliminarMedico('${medico.idMedico}')">Eliminar</button>
                </td>
            `;
            tablaMedicosBody.appendChild(tr);
        });
    })
    .catch(err => alert('Error cargando médicos: ' + err));
}

// Guardar o actualizar médico
medicoForm.addEventListener('submit', e => {
    e.preventDefault();

    const idMedico = idMedicoInput.value.trim();
    const identificacion = identificacionInput.value.trim();
    const nombres = nombresInput.value.trim();
    const telefono = telefonoInput.value.trim();
    const correo = correoInput.value.trim();

    if (!idMedico || !identificacion || !nombres || !telefono || !correo) {
        alert('Por favor complete todos los campos.');
        return;
    }

    const medicoData = { idMedico, identificacion, nombres, telefono, correo };

    const metodo = existeMedico(idMedico) ? 'PUT' : 'POST';
    const url = metodo === 'POST' ? apiUrl : `${apiUrl}/${idMedico}`;

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(medicoData),
    })
    .then(res => {
        if (!res.ok) return res.json().then(e => Promise.reject(e.error));
        return res.json();
    })
    .then(() => {
        alert(metodo === 'POST' ? 'Médico agregado' : 'Médico actualizado');
        limpiarFormulario();
        cargarMedicos();
    })
    .catch(err => alert('Error: ' + err));
});

// Verifica si ya existe un médico con ese ID (solo en frontend para saber si es PUT o POST)
function existeMedico(idMedico) {
    return Array.from(tablaMedicosBody.children).some(
        row => row.children[0].textContent === idMedico
    );
}

// Llenar el formulario para editar
function editarMedico(idMedico) {
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        const medico = data.find(m => m.idMedico === idMedico);
        if (!medico) {
            alert('Médico no encontrado');
            return;
        }
        idMedicoInput.value = medico.idMedico;
        identificacionInput.value = medico.identificacion;
        nombresInput.value = medico.nombres;
        telefonoInput.value = medico.telefono;
        correoInput.value = medico.correo;
    });
}

// Eliminar médico
function eliminarMedico(idMedico) {
    if (!confirm('¿Seguro que quieres eliminar este médico?')) return;

    fetch(`${apiUrl}/${idMedico}`, { method: 'DELETE' })
    .then(res => {
        if (!res.ok) throw new Error('Error al eliminar médico');
        return res.json();
    })
    .then(() => {
        alert('Médico eliminado');
        cargarMedicos();
    })
    .catch(err => alert(err));
}

// Limpiar formulario
function limpiarFormulario() {
    idMedicoInput.value = '';
    identificacionInput.value = '';
    nombresInput.value = '';
    telefonoInput.value = '';
    correoInput.value = '';
}

// Cargar médicos al iniciar la página
cargarMedicos();
 
function cargarPacientes() {
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        tablaPacientesBody.innerHTML = '';
        data.forEach(paciente => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${paciente.idpaciente}</td>
                <td>${paciente.identificacion}</td>
                <td>${paciente.nombres}</td>
                <td>${paciente.telefono}</td>
                <td>${paciente.correo}</td>
                <td>
                    <button class="edit-btn" onclick="editarPaciente('${paciente.idpaciente}')">Editar</button>
                    <button class="delete-btn" onclick="eliminarPaciente('${paciente.idpaciente}')">Eliminar</button>
                </td>
            `;
            tablaPacientesBody.appendChild(tr);
        });
    })
    .catch(err => alert('Error cargando pacientes: ' + err));
}

pacienteForm.addEventListener('submit', e => {
    e.preventDefault();

    const idPaciente = idPacienteInput.value.trim();
    const identificacion = identificacionInput.value.trim();
    const nombres = nombresInput.value.trim();
    const telefono = telefonoInput.value.trim();
    const correo = correoInput.value.trim();

    if (!idPaciente || !identificacion || !nombres || !telefono || !correo) {
        alert('Por favor complete todos los campos.');
        return;
    }

    const pacienteData = { idpaciente: idPaciente, identificacion, nombres, telefono, correo };

    const metodo = existePaciente(idPaciente) ? 'PUT' : 'POST';
    const url = metodo === 'POST' ? apiUrl : `${apiUrl}/${idPaciente}`;

    fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pacienteData),
    })
    .then(res => {
        if (!res.ok) return res.json().then(e => Promise.reject(e.error));
        return res.json();
    })
    .then(() => {
        alert(metodo === 'POST' ? 'Paciente agregado' : 'Paciente actualizado');
        limpiarFormulario();
        cargarPacientes();
    })
    .catch(err => alert('Error: ' + err));
});

function existePaciente(idPaciente) {
    return Array.from(tablaPacientesBody.children).some(
        row => row.children[0].textContent === idPaciente
    );
}

function editarPaciente(idPaciente) {
    fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        const paciente = data.find(p => p.idpaciente === idPaciente);
        if (!paciente) {
            alert('Paciente no encontrado');
            return;
        }
        idPacienteInput.value = paciente.idpaciente;
        identificacionInput.value = paciente.identificacion;
        nombresInput.value = paciente.nombres;
        telefonoInput.value = paciente.telefono;
        correoInput.value = paciente.correo;
    });
}

function eliminarPaciente(idPaciente) {
    if (!confirm('¿Seguro que quieres eliminar este paciente?')) return;

    fetch(`${apiUrl}/${idPaciente}`, { method: 'DELETE' })
    .then(res => {
        if (!res.ok) throw new Error('Error al eliminar paciente');
        return res.json();
    })
    .then(() => {
        alert('Paciente eliminado');
        cargarPacientes();
    })
    .catch(err => alert(err));
}

function limpiarFormulario() {
    idPacienteInput.value = '';
    identificacionInput.value = '';
    nombresInput.value = '';
    telefonoInput.value = '';
    correoInput.value = '';
}

cargarPacientes();