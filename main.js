// 🚀 PARTE 1 – SELECCIÓN Y
// MANIPULACIÓN (Nivel básico)
// 🟢 Tarea
// Cuando cargue la página:
// 👉 Cambia el título a:
// Bienvenido al Panel Interactivo
// 🎯 Objetivo
// ● Practicar querySelector
// ● Usar textContent

// document.addEventListener("DOMContentLoaded", (event) => {
//   console.log("DOM fully loaded and parsed");
// });

document.addEventListener("DOMContentLoaded", (event) => {
  const title = document.querySelector("#titulo");
  title.textContent = "Bienvenido al Panel Interactivo";
});

// ⚡ PARTE 2 – EVENTOS (Nivel básico-medio)
// 🟡 Tarea
// Cuando el usuario escriba su nombre:
// 👉 Mostrar en consola:
// Hola, [nombre]
// 🎯 Objetivo
// ● Evento input
// ● Uso de .value

document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("nombre");

  nameInput.addEventListener("input", () => {
    console.log(`Hola, ${nameInput.value}`);
  });
});

// 📋 PARTE 3 – FORMULARIO Y
// VALIDACIÓN (Nivel medio)
// 🟡 Tarea
// Al enviar el formulario:
// ❌ Si:
// ● Nombre vacío
// ● Mensaje vacío
// 👉 Mostrar error en pantalla
// ✔ Si es válido:
// ● Añadir el mensaje a la lista
// ● Limpiar inputs
// ⚠️ Reglas
// ● Usar submit
// ● Usar preventDefault()
// ● NO usar alert()
// 👉 Tal como se explica en el PDF, la validación mejora UX y evita errores

// let errorMessage = document.getElementById("error");
// errorMessage.textContent("your name field is empty");
// errorMessage.textContent("your message field is empty");
// errorMessage.textContent("fill both fields");

// send button used
// -> check if name and message fields is not empty
// -> if it's filled, show add message to the list
// -> if it's empty show message in <p>

// -> preventDefault() each time load, not to delete

// let submit = document.getElementById("")

// let ul = document.getElementById("lista");
// arr = [];
// let element_li;
// arr.forEach(element => {
//     element_li = document.createElement('li');
//     element_li.textContent = element;
//     ul.appendChild(element_li);
// });

const form = document.getElementById("formulario");
const nameInput = document.getElementById("nombre");
const messageInput = document.getElementById("mensaje");
const errorMessage = document.getElementById("error");
const list = document.getElementById("lista");

errorMessage.style.color = "red";

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const name = nameInput.value;
    const message = messageInput.value;

    if(name === "" && message === ""){
        errorMessage.textContent = "Please fill both of fields.";
        return;
    } else if ( name === ""){
        errorMessage.textContent = "Name field is empty.";
        return;
    }else if (message === ""){
        errorMessage.textContent = "Message field is empty.";
        return;
    }

    errorMessage.textContent = "";

    const li = document.createElement("li");
    li.textContent = message;

    list.appendChild(li);

    nameInput.value = "";
    messageInput.value = "";


});
