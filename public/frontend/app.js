// --- RUTA CORREGIDA PARA PRODUCCIÓN ---
// Cambiamos 'http://localhost:3000/api' por '/api'
const API_URL = '/api';

function mostrarVista(vistaId) {
    const vistas = document.querySelectorAll('.vista');
    vistas.forEach(vista => vista.style.display = 'none');

    document.getElementById(vistaId).style.display = 'block';

    if (vistaId === 'vista-listar-materias') cargarMaterias();
    else if (vistaId === 'vista-listar-personal') {
        cargarEstudiantes();
        cargarProfesores();
    }
    else if (vistaId === 'vista-listar-asignaturas') cargarAsignaturas();
    else if (vistaId === 'vista-listar-notas') cargarNotas();
    else if (vistaId === 'vista-registrar-asignatura') cargarOpcionesAsignatura();
    else if (vistaId === 'vista-registrar-nota') cargarOpcionesNota();
    else if (vistaId === 'vista-dashboard') verificarEstadoSistema(); 
}

async function verificarEstadoSistema() {
    try {
        const [resM, resE, resP, resA] = await Promise.all([
            fetch(`${API_URL}/materias`), fetch(`${API_URL}/estudiantes`),
            fetch(`${API_URL}/profesores`), fetch(`${API_URL}/asignaturas`)
        ]);

        const materias = await resM.json();
        const estudiantes = await resE.json();
        const profesores = await resP.json();
        const asignaturas = await resA.json();

        const tarjeta2 = document.getElementById('tarjeta-paso-2');
        const tarjeta3 = document.getElementById('tarjeta-paso-3');
        const tarjeta4 = document.getElementById('tarjeta-paso-4');
        const menuPersonal = document.getElementById('menu-personal');
        
        menuPersonal.style.display = materias.length > 0 ? 'block' : 'none';
        
        if (materias.length > 0) {
            tarjeta2.classList.remove('inactivo');
            tarjeta2.setAttribute('onclick', "mostrarVista('vista-listar-personal')");
        } else {
            tarjeta2.classList.add('inactivo');
            tarjeta2.removeAttribute('onclick');
        }

        if (materias.length > 0 && estudiantes.length > 0 && profesores.length > 0) {
            tarjeta3.classList.remove('inactivo');
            tarjeta3.setAttribute('onclick', "mostrarVista('vista-listar-asignaturas')");
            document.getElementById('menu-asignaturas').style.display = 'block';
        } else {
            tarjeta3.classList.add('inactivo');
            tarjeta3.removeAttribute('onclick');
            document.getElementById('menu-asignaturas').style.display = 'none';
        }

        if (asignaturas.length > 0) {
            tarjeta4.classList.remove('inactivo');
            tarjeta4.setAttribute('onclick', "mostrarVista('vista-listar-notas')");
            document.getElementById('menu-notas').style.display = 'block';
        } else {
            tarjeta4.classList.add('inactivo');
            tarjeta4.removeAttribute('onclick');
            document.getElementById('menu-notas').style.display = 'none';
        }
    } catch (error) {
        console.error('Error al verificar:', error);
    }
}

// --- MODULO MATERIAS ---
async function cargarMaterias() {
    const res = await fetch(`${API_URL}/materias`);
    const data = await res.json();
    const tbody = document.getElementById('tbody-materias');
    tbody.innerHTML = ''; 
    data.forEach(m => {
        tbody.innerHTML += `<tr><td>${m.id}</td><td>${m.nombre_materia}</td>
        <td><button onclick="editarMateria(${m.id})">Editar</button><button onclick="eliminarMateria(${m.id})">Eliminar</button></td></tr>`;
    });
}
async function guardarMateria(e) {
    e.preventDefault(); 
    const id = document.getElementById('materia-id').value;
    const nombre = document.getElementById('materia-nombre').value;
    const url = id ? `${API_URL}/materias/${id}` : `${API_URL}/materias`;
    await fetch(url, { method: id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre_materia: nombre }) });
    document.getElementById('form-materia').reset();
    document.getElementById('materia-id').value = ''; 
    mostrarVista('vista-listar-materias');
}
async function eliminarMateria(id) {
    if (!confirm('Eliminar materia?')) return;
    await fetch(`${API_URL}/materias/${id}`, { method: 'DELETE' });
    cargarMaterias(); 
}
async function editarMateria(id) {
    const res = await fetch(`${API_URL}/materias/${id}`);
    const data = await res.json();
    document.getElementById('materia-id').value = data.id;
    document.getElementById('materia-nombre').value = data.nombre_materia;
    mostrarVista('vista-registrar-materia');
}

// --- MODULO ESTUDIANTES ---
async function cargarEstudiantes() {
    const res = await fetch(`${API_URL}/estudiantes`);
    const data = await res.json();
    const tbody = document.getElementById('tbody-estudiantes');
    tbody.innerHTML = '';
    data.forEach(e => {
        tbody.innerHTML += `<tr><td>${e.documento}</td><td>${e.nombre} ${e.apellido}</td>
        <td><button onclick="editarEstudiante(${e.id})">Editar</button><button onclick="eliminarEstudiante(${e.id})">Eliminar</button></td></tr>`;
    });
}
async function guardarEstudiante(e) {
    e.preventDefault();
    const id = document.getElementById('estudiante-id').value;
    const datos = { documento: document.getElementById('estudiante-doc').value, nombre: document.getElementById('estudiante-nombre').value, apellido: document.getElementById('estudiante-apellido').value };
    const url = id ? `${API_URL}/estudiantes/${id}` : `${API_URL}/estudiantes`;
    const res = await fetch(url, { method: id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
    if (!res.ok) return alert((await res.json()).error);
    document.getElementById('form-estudiante').reset();
    document.getElementById('estudiante-id').value = ''; 
    mostrarVista('vista-listar-personal');
}
async function eliminarEstudiante(id) {
    if (!confirm('Eliminar estudiante?')) return;
    await fetch(`${API_URL}/estudiantes/${id}`, { method: 'DELETE' });
    cargarEstudiantes();
}
async function editarEstudiante(id) {
    const res = await fetch(`${API_URL}/estudiantes/${id}`);
    const data = await res.json();
    document.getElementById('estudiante-id').value = data.id;
    document.getElementById('estudiante-doc').value = data.documento;
    document.getElementById('estudiante-nombre').value = data.nombre;
    document.getElementById('estudiante-apellido').value = data.apellido;
    mostrarVista('vista-registrar-estudiante');
}

// --- MODULO PROFESORES ---
async function cargarProfesores() {
    const res = await fetch(`${API_URL}/profesores`);
    const data = await res.json();
    const tbody = document.getElementById('tbody-profesores');
    tbody.innerHTML = '';
    data.forEach(p => {
        tbody.innerHTML += `<tr><td>${p.documento}</td><td>${p.nombre} ${p.apellido}</td>
        <td><button onclick="editarProfesor(${p.id})">Editar</button><button onclick="eliminarProfesor(${p.id})">Eliminar</button></td></tr>`;
    });
}
async function guardarProfesor(e) {
    e.preventDefault();
    const id = document.getElementById('profesor-id').value;
    const datos = { documento: document.getElementById('profesor-doc').value, nombre: document.getElementById('profesor-nombre').value, apellido: document.getElementById('profesor-apellido').value };
    const url = id ? `${API_URL}/profesores/${id}` : `${API_URL}/profesores`;
    const res = await fetch(url, { method: id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
    if (!res.ok) return alert((await res.json()).error);
    document.getElementById('form-profesor').reset();
    document.getElementById('profesor-id').value = ''; 
    mostrarVista('vista-listar-personal');
}
async function eliminarProfesor(id) {
    if (!confirm('Eliminar profesor?')) return;
    await fetch(`${API_URL}/profesores/${id}`, { method: 'DELETE' });
    cargarProfesores();
}
async function editarProfesor(id) {
    const res = await fetch(`${API_URL}/profesores/${id}`);
    const data = await res.json();
    document.getElementById('profesor-id').value = data.id;
    document.getElementById('profesor-doc').value = data.documento;
    document.getElementById('profesor-nombre').value = data.nombre;
    document.getElementById('profesor-apellido').value = data.apellido;
    mostrarVista('vista-registrar-profesor');
}

// --- MODULO ASIGNATURAS ---
async function cargarAsignaturas() {
    const res = await fetch(`${API_URL}/asignaturas`);
    const data = await res.json();
    const tbody = document.getElementById('tbody-asignaturas');
    tbody.innerHTML = '';
    data.forEach(a => {
        tbody.innerHTML += `<tr><td>${a.id}</td><td>${a.nombre_materia}</td><td>${a.profesor_nombre} ${a.profesor_apellido}</td><td>${a.estudiante_nombre} ${a.estudiante_apellido}</td>
        <td><button onclick="eliminarAsignatura(${a.id})">Eliminar</button></td></tr>`;
    });
}
async function cargarOpcionesAsignatura() {
    const [resM, resP, resE] = await Promise.all([fetch(`${API_URL}/materias`), fetch(`${API_URL}/profesores`), fetch(`${API_URL}/estudiantes`)]);
    const mat = await resM.json(); const prof = await resP.json(); const est = await resE.json();
    
    document.getElementById('asig-materia').innerHTML = mat.map(m => `<option value="${m.id}">${m.nombre_materia}</option>`).join('');
    document.getElementById('asig-profesor').innerHTML = prof.map(p => `<option value="${p.id}">${p.nombre} ${p.apellido}</option>`).join('');
    document.getElementById('asig-estudiante').innerHTML = est.map(e => `<option value="${e.id}">${e.nombre} ${e.apellido}</option>`).join('');
}
async function guardarAsignatura(e) {
    e.preventDefault();
    const datos = { id_materia: document.getElementById('asig-materia').value, id_profesor: document.getElementById('asig-profesor').value, id_estudiante: document.getElementById('asig-estudiante').value };
    await fetch(`${API_URL}/asignaturas`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
    document.getElementById('form-asignatura').reset();
    mostrarVista('vista-listar-asignaturas');
}
async function eliminarAsignatura(id) {
    if (!confirm('Eliminar esta asociacion?')) return;
    await fetch(`${API_URL}/asignaturas/${id}`, { method: 'DELETE' });
    cargarAsignaturas();
}

// --- MODULO NOTAS ---
async function cargarNotas() {
    const res = await fetch(`${API_URL}/notas`);
    const data = await res.json();
    const tbody = document.getElementById('tbody-notas');
    tbody.innerHTML = '';
    data.forEach(n => {
        tbody.innerHTML += `<tr><td>${n.nombre_materia}</td><td>${n.estudiante_nombre} ${n.estudiante_apellido}</td><td>${n.valor_nota}</td>
        <td>
            <button onclick="editarNota(${n.id}, ${n.valor_nota})">Editar</button>
            <button onclick="eliminarNota(${n.id})">Eliminar</button>
        </td></tr>`;
    });
}
async function cargarOpcionesNota() {
    const res = await fetch(`${API_URL}/asignaturas`);
    const data = await res.json();
    document.getElementById('nota-asignatura').innerHTML = data.map(a => `<option value="${a.id}">${a.nombre_materia} - ${a.estudiante_nombre} ${a.estudiante_apellido}</option>`).join('');
}
async function guardarNota(e) {
    e.preventDefault();
    const id = document.getElementById('nota-id').value;
    const datos = { id_asignatura: document.getElementById('nota-asignatura').value, valor_nota: document.getElementById('nota-valor').value };
    const url = id ? `${API_URL}/notas/${id}` : `${API_URL}/notas`;
    await fetch(url, { method: id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) });
    document.getElementById('form-nota').reset();
    document.getElementById('nota-id').value = '';
    mostrarVista('vista-listar-notas');
}
async function editarNota(id, valorActual) {
    await cargarOpcionesNota();
    document.getElementById('nota-id').value = id;
    document.getElementById('nota-valor').value = valorActual;
    document.getElementById('nota-asignatura').disabled = true;
    mostrarVista('vista-registrar-nota');
}
async function eliminarNota(id) {
    if (!confirm('Esta seguro de eliminar esta nota?')) return;
    try {
        await fetch(`${API_URL}/notas/${id}`, { method: 'DELETE' });
        cargarNotas(); 
    } catch (error) {
        console.error('Error al eliminar la nota:', error);
    }
}

// --- INICIALIZACION ---
window.onload = () => {
    mostrarVista('vista-dashboard');
};