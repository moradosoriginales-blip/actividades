// ============================================
// PARTIDO MORADO - Portal de Actividades
// JavaScript Puro - Compatible con GitHub Pages
// ============================================

// CONSTANTES
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin54321$$';
const DATE_MIN = '2026-01-30';
const DATE_MAX = '2026-04-12';
const STORAGE_KEY = 'pm_activities';
const SESSION_KEY = 'pm_session';

// ESTADO GLOBAL
let currentUser = null;
let isAdmin = false;
let activities = [];
let currentEditingId = null;
let currentFilterDate = getTodayDate();

// ============================================
// UTILIDADES
// ============================================

function getTodayDate() {
    const today = new Date('2026-01-30'); // Usar la fecha mínima como "hoy" para demostración
    return today.toISOString().split('T')[0];
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Cargar sesión guardada
    const savedSession = localStorage.getItem(SESSION_KEY);
    if (savedSession) {
        const session = JSON.parse(savedSession);
        currentUser = session.user;
        isAdmin = session.isAdmin;
    }

    // Cargar actividades
    loadActivities();

    // Configurar event listeners
    setupEventListeners();

    // Establecer fecha mínima y máxima en input de fecha
    document.getElementById('dateFilter').min = DATE_MIN;
    document.getElementById('dateFilter').max = DATE_MAX;
    document.getElementById('dateFilter').value = currentFilterDate;

    document.getElementById('activityDate').min = DATE_MIN;
    document.getElementById('activityDate').max = DATE_MAX;

    // Mostrar UI según estado de login
    updateUI();

    // Mostrar actividades del día
    renderActivities();
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Login
    document.getElementById('loginBtn').addEventListener('click', openLoginModal);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('loginCloseBtn').addEventListener('click', closeLoginModal);
    document.getElementById('loginCancelBtn').addEventListener('click', closeLoginModal);

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Nueva Actividad
    const newActivityBtn = document.getElementById('newActivityBtn');
    if (newActivityBtn) {
        newActivityBtn.addEventListener('click', openNewActivityModal);
    }

    // Modal CRUD
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalCancelBtn').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === document.getElementById('modalOverlay')) {
            closeModal();
        }
    });

    // Formulario de actividad
    document.getElementById('activityForm').addEventListener('submit', handleActivitySubmit);

    // Filtro de fecha
    document.getElementById('dateFilter').addEventListener('change', (e) => {
        currentFilterDate = e.target.value;
        renderActivities();
    });
}

// ============================================
// LOGIN
// ============================================

function openLoginModal() {
    document.getElementById('loginModal').classList.add('show');
    document.getElementById('username').focus();
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('show');
    document.getElementById('loginForm').reset();
    document.getElementById('loginError').classList.remove('show');
}

function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');

    // Limpiar error previo
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';

    // Validar credenciales
    if (username === ADMIN_USER && password === ADMIN_PASS) {
        currentUser = username;
        isAdmin = true;

        // Guardar sesión
        const session = {
            user: currentUser,
            isAdmin: isAdmin,
            timestamp: Date.now()
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));

        // Actualizar UI
        updateUI();

        // Cerrar modal
        closeLoginModal();
    } else {
        // Credenciales incorrectas
        errorDiv.textContent = 'Usuario o contraseña incorrectos';
        errorDiv.classList.add('show');
    }
}

function handleLogout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        currentUser = null;
        isAdmin = false;
        localStorage.removeItem(SESSION_KEY);
        updateUI();
        renderActivities();
    }
}

function updateUI() {
    const userInfo = document.getElementById('userInfo');
    const newActivityBtn = document.getElementById('newActivityBtn');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (isAdmin && currentUser) {
        // Usuario es admin
        document.getElementById('currentUser').textContent = currentUser;
        document.getElementById('currentRole').textContent = 'Administrador';
        userInfo.style.display = 'block';
        newActivityBtn.style.display = 'inline-flex';
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-flex';

        // ←←← Líneas agregadas: refrescar la vista de actividades
        renderActivities();
    } else {
        // Usuario no autenticado
        userInfo.style.display = 'none';
        newActivityBtn.style.display = 'none';
        loginBtn.style.display = 'inline-flex';
        logoutBtn.style.display = 'none';
    }
}

// ============================================
// ACTIVIDADES - CRUD
// ============================================

function loadActivities() {
    const saved = localStorage.getItem(STORAGE_KEY);
    activities = saved ? JSON.parse(saved) : getDefaultActivities();
}

function saveActivities() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
}

function getDefaultActivities() {
    return [
        {
            id: '1',
            nombre: 'Recibimiento',
            hora: '09:00',
            lugar: 'Aeropuerto Luis Concha Ibérico',
            fecha: '2026-01-30',
            descripcion: 'Recibimiento de nuestros candidatos en el aeropuerto. Bienvenida oficial con presencia de militantes y medios de comunicación.'
        },
        {
            id: '2',
            nombre: 'Conferencia de Prensa',
            hora: '10:30',
            lugar: 'Rest. Mondragón, calle Institucional, Mz. A Lt. 24',
            fecha: '2026-01-30',
            descripcion: 'Conferencia de prensa con los candidatos a Senadores y Diputados por la Región Piura.'
        },
        {
            id: '3',
            nombre: 'Caravana',
            hora: '17:00',
            lugar: 'Pto. encuentro Parque Centenario, frente a San Martín',
            fecha: '2026-01-30',
            descripcion: 'Caravana política por las principales avenidas de Piura. Movilización de militantes y simpatizantes.'
        },
        {
            id: '4',
            nombre: 'Presentación de Candidatos',
            hora: '19:00',
            lugar: 'Rest. Mondragón, calle Institucional, Mz. A Lt. 24',
            fecha: '2026-01-30',
            descripcion: 'Presentación oficial de los candidatos a Senadores y Diputados por la Región Piura.'
        },
        {
            id: '5',
            nombre: 'Reunión de Coordinación',
            hora: '14:00',
            lugar: 'Oficina Central del Partido Morado',
            fecha: '2026-01-31',
            descripcion: 'Reunión de coordinación con los líderes locales y regionales.'
        },
        {
            id: '6',
            nombre: 'Actividad Comunitaria',
            hora: '16:00',
            lugar: 'Plaza de Armas',
            fecha: '2026-01-31',
            descripcion: 'Actividad comunitaria para acercarse a los ciudadanos.'
        }
    ];
}

function openNewActivityModal() {
    if (!isAdmin) {
        alert('Solo los administradores pueden crear actividades');
        return;
    }

    currentEditingId = null;
    document.getElementById('modalTitle').textContent = 'Nueva Actividad';
    document.getElementById('modalSubmitBtn').textContent = 'Crear Actividad';
    document.getElementById('activityForm').reset();
    document.getElementById('activityDate').value = currentFilterDate;
    document.getElementById('modalOverlay').classList.add('show');
}

function openEditActivityModal(id) {
    if (!isAdmin) {
        alert('Solo los administradores pueden editar actividades');
        return;
    }

    const activity = activities.find(a => a.id === id);
    if (!activity) return;

    currentEditingId = id;
    document.getElementById('modalTitle').textContent = 'Editar Actividad';
    document.getElementById('modalSubmitBtn').textContent = 'Actualizar Actividad';

    document.getElementById('activityName').value = activity.nombre;
    document.getElementById('activityDate').value = activity.fecha;
    document.getElementById('activityTime').value = activity.hora;
    document.getElementById('activityLocation').value = activity.lugar;
    document.getElementById('activityDescription').value = activity.descripcion || '';

    document.getElementById('modalOverlay').classList.add('show');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('show');
    currentEditingId = null;
}

function handleActivitySubmit(e) {
    e.preventDefault();

    if (!isAdmin) {
        alert('Solo los administradores pueden crear/editar actividades');
        return;
    }

    const nombre = document.getElementById('activityName').value;
    const fecha = document.getElementById('activityDate').value;
    const hora = document.getElementById('activityTime').value;
    const lugar = document.getElementById('activityLocation').value;
    const descripcion = document.getElementById('activityDescription').value;

    // Validar rango de fechas
    if (fecha < DATE_MIN || fecha > DATE_MAX) {
        alert(`La fecha debe estar entre ${DATE_MIN} y ${DATE_MAX}`);
        return;
    }

    if (currentEditingId) {
        // Editar actividad existente
        const activity = activities.find(a => a.id === currentEditingId);
        if (activity) {
            activity.nombre = nombre;
            activity.fecha = fecha;
            activity.hora = hora;
            activity.lugar = lugar;
            activity.descripcion = descripcion;
        }
    } else {
        // Crear nueva actividad
        const newActivity = {
            id: Date.now().toString(),
            nombre,
            fecha,
            hora,
            lugar,
            descripcion
        };
        activities.push(newActivity);
    }

    saveActivities();
    renderActivities();
    closeModal();
}

function deleteActivity(id) {
    if (!isAdmin) {
        alert('Solo los administradores pueden eliminar actividades');
        return;
    }

    if (confirm('¿Estás seguro de que deseas eliminar esta actividad?')) {
        activities = activities.filter(a => a.id !== id);
        saveActivities();
        renderActivities();
    }
}

// ============================================
// RENDERIZADO
// ============================================

function renderActivities() {
    const container = document.getElementById('activitiesContainer');
    container.innerHTML = '';

    // Filtrar actividades por fecha seleccionada
    const filteredActivities = activities.filter(a => a.fecha === currentFilterDate);

    if (filteredActivities.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-calendar-event"></i>
                <h2>No hay actividades para esta fecha</h2>
                <p>Selecciona otra fecha o crea una nueva actividad</p>
            </div>
        `;
        return;
    }

    // Ordenar por hora
    const sorted = [...filteredActivities].sort((a, b) => {
        return a.hora.localeCompare(b.hora);
    });

    // Crear sección de fecha
    const dateSection = document.createElement('div');
    dateSection.className = 'activities-section';

    const dateHeader = document.createElement('div');
    dateHeader.className = 'date-header';
    dateHeader.innerHTML = `
        <h2 class="date-title">
            ${formatDate(currentFilterDate)}
        </h2>
    `;
    dateSection.appendChild(dateHeader);

    const grid = document.createElement('div');
    grid.className = 'activities-grid';

    sorted.forEach(activity => {
        grid.appendChild(createActivityCard(activity));
    });

    dateSection.appendChild(grid);
    container.appendChild(dateSection);
}

function createActivityCard(activity) {
    const card = document.createElement('div');
    card.className = 'activity-card';

    const cardHeader = document.createElement('div');
    cardHeader.className = 'card-header';

    const title = document.createElement('h3');
    title.className = 'activity-name';
    title.textContent = activity.nombre;

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    if (isAdmin) {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'btn-icon';
        editBtn.innerHTML = '<i class="bi bi-pencil"></i>';
        editBtn.title = 'Editar';
        editBtn.addEventListener('click', () => openEditActivityModal(activity.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-icon delete';
        deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
        deleteBtn.title = 'Eliminar';
        deleteBtn.addEventListener('click', () => deleteActivity(activity.id));

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
    }

    cardHeader.appendChild(title);
    cardHeader.appendChild(actions);

    const cardBody = document.createElement('div');
    cardBody.className = 'card-body';

    const timeDetail = document.createElement('div');
    timeDetail.className = 'activity-detail';
    timeDetail.innerHTML = `
        <i class="bi bi-clock"></i>
        <span class="activity-time">${activity.hora}</span>
    `;

    const locationDetail = document.createElement('div');
    locationDetail.className = 'activity-detail';
    locationDetail.innerHTML = `
        <i class="bi bi-geo-alt"></i>
        <span class="activity-location">${activity.lugar}</span>
    `;

    cardBody.appendChild(timeDetail);
    cardBody.appendChild(locationDetail);

    if (activity.descripcion) {
        const descDiv = document.createElement('div');
        descDiv.className = 'activity-description';
        descDiv.innerHTML = `<p>${activity.descripcion}</p>`;
        cardBody.appendChild(descDiv);
    }

    card.appendChild(cardHeader);
    card.appendChild(cardBody);

    return card;
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };
    return date.toLocaleDateString('es-PE', options).toUpperCase();
}
