// Capturar elementos
// --- SELECCIÓN DE ELEMENTOS DEL DOM ---
// Obtenemos las referencias a los elementos HTML para interactuar con ellos
const formulario = document.getElementById("usuario");
const input = document.getElementById("inputTarea");
const lista = document.getElementById("contLista");
const estadistica = document.getElementById("estadistica");

// --- VARIABLES DE ESTADO ---
// Estas variables rastrean los datos de la aplicación
let pendientes = 0;
let completadas = 0;
let id = 1; // Contador para asignar identificadores únicos a cada tarea

// --- EVENTO: AGREGAR TAREA ---
// Escuchamos el envío del formulario
formulario.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario

    const texto = input.value.trim(); // Obtenemos el texto y quitamos espacios en blanco

    // Validación: no permitir tareas vacías
    if (texto === "") {
        alert("Debe escribir una tarea");
        return;
    }

    crearTarea(texto); // Llamamos a la función constructora
    input.value = "";   // Limpiamos el campo de entrada
});

// --- FUNCIÓN: CREAR ESTRUCTURA DE TAREA ---
function crearTarea(texto) {
    id++; // Incrementamos el ID para la nueva tarea

    // Creamos el contenedor principal (<article>)
    const article = document.createElement("article");
    article.classList.add("tareas"); // Le añadimos la clase CSS definida previamente
    article.setAttribute("id", id);   // Asignamos el ID único

    // Creamos los elementos internos: Label y Checkbox
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Creamos el texto de la tarea
    const spanTexto = document.createElement("span");
    spanTexto.textContent = " " + texto;

    // BOTÓN EDITAR: Creamos un icono (i) usando FontAwesome
    const btnEditar = document.createElement("i");
    btnEditar.classList.add("fa-solid", "fa-pen", "editar");
    btnEditar.style.cursor = "pointer";
    btnEditar.style.marginLeft = "10px";

    // BOTÓN ELIMINAR: Creamos un icono (i) usando FontAwesome
    const btnEliminar = document.createElement("i");
    btnEliminar.classList.add("fa-solid", "fa-trash", "borrar");
    btnEliminar.style.cursor = "pointer";
    btnEliminar.style.marginLeft = "10px";

    // --- ENSAMBLADO ---
    // Agregamos el checkbox y texto dentro del label, y todo al artículo
    label.appendChild(checkbox);
    label.appendChild(spanTexto);

    article.appendChild(label);
    article.appendChild(btnEditar);
    article.appendChild(btnEliminar);

    // Agregamos el artículo completo al contenedor de la lista en el HTML
    lista.appendChild(article);

    // Actualizamos el contador y la interfaz
    pendientes++;
    actualizarEstadistica();

    // --- LÓGICA DE INTERACCIÓN ---

    // COMPLETAR / DESMARCAR: Evento al hacer clic en el checkbox
    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            completadas++;
            pendientes--;
        } else {
            completadas--;
            pendientes++;
        }
        actualizarEstadistica();
    });

    // ELIMINAR TAREA: Evento al hacer clic en el icono de papelera
    btnEliminar.addEventListener("click", function () {
        // Ajustamos los contadores según el estado de la tarea al eliminarla
        if (checkbox.checked) {
            completadas--;
        } else {
            pendientes--;
        }

        lista.removeChild(article); // Quitamos el nodo del DOM
        actualizarEstadistica();
    });

    // EDITAR TAREA: Evento para cambiar el texto mediante un prompt
    btnEditar.addEventListener("click", function () {
        const nuevoTexto = prompt("Editar tarea:", spanTexto.textContent.trim());

        // Si el usuario escribió algo, actualizamos el contenido
        if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
            spanTexto.textContent = " " + nuevoTexto.trim();
        }
    });
}

// --- FUNCIÓN: ACTUALIZAR ESTADÍSTICAS ---
// Refleja los cambios en las variables de estado dentro del elemento HTML estadistica
function actualizarEstadistica() {
    estadistica.textContent =
        "Tareas pendientes: " + pendientes +
        " | Completadas: " + completadas;
}