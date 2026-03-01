/**
 * Desafío 5 - Todo List
 * Requisitos:
 * - Agregar tareas (input + botón)
 * - Eliminar tarea
 * - Contar total tareas
 * - Marcar completada (checkbox)
 * - Contar total realizadas (filter + count)
 * - Iniciar con al menos 3 tareas y renderizar recorriendo el arreglo
 */

const tareas = [
  { id: 16, descripcion: "Hacer mercado", completado: false },
  { id: 60, descripcion: "Estudiar para la prueba", completado: true },
  { id: 24, descripcion: "Sacar a pasear a Tobby", completado: false }
];

const taskTbody = document.querySelector("#taskTbody");
const totalCount = document.querySelector("#totalCount");
const doneCount = document.querySelector("#doneCount");
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const errorMsg = document.querySelector("#errorMsg");

function renderTareas() {
  taskTbody.innerHTML = "";

  // Render recorriendo el arreglo (for..of)
  for (const tarea of tareas) {
    const tr = document.createElement("tr");

    const tdId = document.createElement("td");
    tdId.textContent = tarea.id;

    const tdDesc = document.createElement("td");
    tdDesc.textContent = tarea.descripcion;
    if (tarea.completado) tdDesc.classList.add("task-done");

    const tdCheck = document.createElement("td");
    tdCheck.classList.add("center");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completado;
    checkbox.addEventListener("change", () => toggleCompletado(tarea.id));
    tdCheck.appendChild(checkbox);

    const tdDel = document.createElement("td");
    tdDel.classList.add("center");
    const delBtn = document.createElement("button");
    delBtn.className = "icon-btn del";
    delBtn.type = "button";
    delBtn.title = "Eliminar";
    delBtn.textContent = "✖";
    delBtn.addEventListener("click", () => eliminarTarea(tarea.id));
    tdDel.appendChild(delBtn);

    tr.appendChild(tdId);
    tr.appendChild(tdDesc);
    tr.appendChild(tdCheck);
    tr.appendChild(tdDel);

    taskTbody.appendChild(tr);
  }

  actualizarResumen();
}

function actualizarResumen() {
  // Total tareas
  totalCount.textContent = tareas.length;

  // Total realizadas (hint: filtrar y luego contar)
  const realizadas = tareas.filter((t) => t.completado).length;
  doneCount.textContent = realizadas;
}

function limpiarError() {
  errorMsg.textContent = "";
}

function setError(msg) {
  errorMsg.textContent = msg;
}

function agregarTarea() {
  limpiarError();

  const descripcion = taskInput.value.trim();
  if (!descripcion) {
    setError("Debes ingresar una descripción de tarea.");
    return;
  }

  // ID simple y seguro para este desafío: timestamp
  const nuevaTarea = {
    id: Date.now(),
    descripcion,
    completado: false
  };

  tareas.push(nuevaTarea);
  taskInput.value = "";
  taskInput.focus();

  renderTareas();
}

function eliminarTarea(id) {
  const index = tareas.findIndex((t) => t.id === id);
  if (index === -1) return;

  tareas.splice(index, 1);
  renderTareas();
}

function toggleCompletado(id) {
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) return;

  tarea.completado = !tarea.completado;
  renderTareas();
}

// Eventos
addBtn.addEventListener("click", agregarTarea);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") agregarTarea();
});

// Render inicial
renderTareas();