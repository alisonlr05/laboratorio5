
// ── Referencias al DOM ──────────────────────────────────────
const taskInput    = document.querySelector('#taskInput');
const addBtn       = document.querySelector('#addBtn');
const taskList     = document.querySelector('#taskList');
const pendingCount = document.querySelector('#pendingCount');
const errorMsg     = document.querySelector('#errorMsg');
const emptyState   = document.querySelector('#emptyState');

// ── Función: actualizar contador de tareas pendientes ────────
function actualizarContador() {
  // Consultamos el DOM en tiempo real: buscamos items sin clase "done"
  const totalItems   = taskList.querySelectorAll('.task-item').length;
  const itemsDone    = taskList.querySelectorAll('.task-item.done').length;
  const pendientes   = totalItems - itemsDone;

  pendingCount.textContent = pendientes;

  // Animación sutil al cambiar
  pendingCount.style.transform = 'scale(1.25)';
  setTimeout(function () {
    pendingCount.style.transform = 'scale(1)';
  }, 180);
}

// ── Función: mostrar / ocultar estado vacío ──────────────────
function actualizarEstadoVacio() {
  const hayTareas = taskList.querySelector('.task-item') !== null;
  if (hayTareas) {
    emptyState.classList.add('hidden');
  } else {
    emptyState.classList.remove('hidden');
  }
}

// ── Función: mostrar mensaje de error ────────────────────────
function mostrarError(mensaje) {
  errorMsg.textContent = mensaje;
  taskInput.style.borderColor = '#c0605a';
  taskInput.focus();

  // Limpiar error tras 2.5 s
  setTimeout(function () {
    errorMsg.textContent = '';
    taskInput.style.borderColor = '';
  }, 2500);
}

// ── Función: crear y agregar una tarea al DOM ────────────────
function agregarTarea() {
  const valorRaw  = taskInput.value;
  const valorTrim = valorRaw.trim();

  // Validación: vacío o solo espacios
  if (valorTrim === '') {
    mostrarError('⚠ La tarea no puede estar vacía ni contener solo espacios.');
    return;
  }

  // ── Construir el <li> de la tarea ──────────────────────────
  const li = document.createElement('li');
  li.className = 'task-item';

  // Checkbox personalizado (div)
  const checkbox = document.createElement('div');
  checkbox.className  = 'task-checkbox';
  checkbox.title      = 'Marcar como completada';
  checkbox.setAttribute('role', 'checkbox');
  checkbox.setAttribute('aria-checked', 'false');
  checkbox.setAttribute('tabindex', '0');

  // Texto de la tarea
  const span = document.createElement('span');
  span.className   = 'task-text';
  span.textContent = valorTrim;

  // Botón eliminar
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.title     = 'Eliminar tarea';
  deleteBtn.setAttribute('aria-label', 'Eliminar tarea');
  deleteBtn.textContent = '✕';

  // ── Ensamblar nodos ────────────────────────────────────────
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // ── Evento: marcar / desmarcar completada ──────────────────
  function toggleCompletada() {
    const estaHecha = li.classList.contains('done');

    if (estaHecha) {
      // Desmarcar
      li.classList.remove('done');
      checkbox.textContent = '';
      checkbox.setAttribute('aria-checked', 'false');
    } else {
      // Marcar como hecha
      li.classList.add('done');
      checkbox.textContent = '✓';
      checkbox.setAttribute('aria-checked', 'true');
    }

    actualizarContador();
  }

  checkbox.addEventListener('click',  toggleCompletada);

  // Accesibilidad: activar con teclado
  checkbox.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleCompletada();
    }
  });

  // ── Evento: eliminar tarea ─────────────────────────────────
  deleteBtn.addEventListener('click', function () {
    // Animación de salida
    li.classList.add('removing');

    setTimeout(function () {
      // Remover el nodo del DOM
      if (li.parentNode === taskList) {
        taskList.removeChild(li);
      }
      actualizarContador();
      actualizarEstadoVacio();
    }, 260);
  });

  // ── Limpiar input y actualizar UI ─────────────────────────
  taskInput.value = '';
  errorMsg.textContent = '';
  taskInput.style.borderColor = '';
  taskInput.focus();

  actualizarContador();
  actualizarEstadoVacio();
}

// ── Evento: botón "+" ────────────────────────────────────────
addBtn.addEventListener('click', agregarTarea);

// ── Evento: tecla Enter en el input ─────────────────────────
taskInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    agregarTarea();
  }
});

// ── Evento: limpiar error al escribir de nuevo ───────────────
taskInput.addEventListener('input', function () {
  if (errorMsg.textContent !== '') {
    errorMsg.textContent = '';
    taskInput.style.borderColor = '';
  }
});

// ── Inicialización ───────────────────────────────────────────
actualizarContador();
actualizarEstadoVacio();