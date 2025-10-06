"use strict";

// catálogo de productos
const productos = [
  { id: 1, nombre: "Balón de fútbol", precio: 399 },
  { id: 2, nombre: "Raqueta de tenis", precio: 1299 },
  { id: 3, nombre: "Guantes de box", precio: 799 },
  { id: 4, nombre: "Playera deportiva", precio: 249 },
  { id: 5, nombre: "Tenis para correr", precio: 1799 }
];

function saludar() { // manda el saludo de bienvenida
  alert("¡Bienvenido/a a SportXpress!");
}

function pausar() {
  alert("Presiona Aceptar para continuar...");
}

function listarProductos() { // devuelve el catálogo como string
	return productos
		.map(p => `${p.id}) ${p.nombre} — $${p.precio}`)
		.join("\n");
}
// menú principal (ARREGLADO: ahora pregunta y devuelve la opción)
function mostrarMenu() {
  const menu =
    "SportXpress — MENÚ\n\n" +
    "1) Ver catálogo de productos\n" +
    "2) Agregar al carrito (en construcción)\n" +
    "3) Ver carrito (en construcción)\n" +
    "4) Quitar del carrito (en construcción)\n" +
    "5) Vaciar carrito (en construcción)\n" +
    "0) Salir\n\n" +
    "Elige una opción:";

  const entrada = prompt(menu);      // con este comenadose llama y muestra el menú
  if (entrada === null) return "0";  // si elije la opcion, salir
  return entrada.trim();             // devuelve la opción elegida (sin espacios)
}

function VerCatalogo() {// muestra el catálogo en un prompt
	const lista = listarProductos();
	const entrada = prompt
		("CATÁLOGO:\n\n" + lista + "\n\nElije una opción y da clic en aceptar...");
}

// funciones en construcción da aviso al usuario
function AgregarCarrito() { alert("En construcción"); }
function VerCarrito()     { alert("En construcción"); }
function QuitarCarrito()  { alert("En construcción"); }
function VaciarCarrito()  { alert("En construcción"); }

// Bucle principal
function iniciarApp() { // Función principal para iniciar la aplicación
  saludar();

  let opcion = ""; // Variable para almacenar la opción del usuario
	
  while (opcion !== "0") { // Mientras el usuario no elija salir, mostrar el menú
    opcion = mostrarMenu(); // Mostrar el menú y leer la opción
    switch (opcion) { // Ejecutar acción según opción
      case "1":
        VerCatalogo();
        pausar();
        break;
      case "2":
        AgregarCarrito();
        pausar();
        break;
      case "3":
        VerCarrito();
        pausar();
        break;
      case "4":
        QuitarCarrito();
        pausar();
        break;
      case "5":
        VaciarCarrito();
        pausar();
        break;
      case "0":
        alert("¡Gracias por visitar SportXpress!");
        break;
      default:
        alert("Opción no válida. Intenta de nuevo.");
    }
  }
}

iniciarApp();
