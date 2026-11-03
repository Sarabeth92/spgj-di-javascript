// IMPORTS
import { APP_NAME, VERSION, AUTOR } from "./constants.js";

import {
  sumar,
  restar,
  multiplicar,
  dividir
} from "./operations.js";

//import sumar from "./operations.js"; //error a proposito ej 7


import saludo from "./greetings.js";

import primero, {
  SEPARADOR,
  mayusculas
} from "./utils.js";

import {
  areaCirculo as circulo,
  areaCuadrado as cuadrado
} from "./math.js";

import * as personas from "./people.js";

import {
  validarEmail,
  validarTelefono
} from "./validators/index.js";

import {
  agregar,
  completar,
  pendientes,
  listar
} from "./services/tasks.js";


// BÁSICOS

/*1. Crea constants.js que exporte con nombre APP_NAME, VERSION y AUTOR.
Impórtalas en exercises.js y muéstralas en consola.*/
console.log("Ejercicio 1: ");

console.log(APP_NAME);
console.log(VERSION);
console.log(AUTOR);


/*2. En operations.js crea y exporta las funciones sumar, restar,
multiplicar y dividir. Impórtalas y prueba varias operaciones.*/
console.log("Ejercicio 2: ");

console.log(sumar(5, 3));
console.log(restar(10, 4));
console.log(multiplicar(3, 4));
console.log(dividir(10, 2));


/*3. Crea greetings.js con una exportación por defecto: la función saludar(nombre).
Impórtala con un nombre distinto al original y úsala con tu nombre.*/
console.log("Ejercicio 3: ");

console.log(saludo("Sara"));


/*4. Crea utils.js que exporte con nombre la constante SEPARADOR y la función
mayusculas(texto), y por defecto una función primero(array).*/
console.log("Ejercicio 4: ");

console.log(SEPARADOR);
console.log(mayusculas("hola"));
console.log(primero(["Ana", "Luis", "Marta"]));


// PARA PENSAR

/*5. En math.js exporta areaCirculo(radio) y areaCuadrado(lado).
Impórtalas con los alias circulo y cuadrado.*/
console.log("Ejercicio 5: ");

console.log(circulo(5).toFixed(2));
console.log(cuadrado(4));


/*6. En people.js exporta varias constantes con nombres de personas.
Impórtalas todas como namespace y recórrelas con Object.values().*/
console.log("Ejercicio 6: ");

Object.values(personas).forEach(persona => {
  console.log(persona);
});


/*7. Provoca a propósito estos dos errores y anota el mensaje exacto
de la consola.

1. Quitar type="module" del script de index.html.

Error:
Uncaught SyntaxError: Cannot use import statement outside a module
index.html:1 Unsafe attempt to load URL file:///C:/Users/sarab/Desktop/DI/di-javascript/src/06-modules/index.html from frame with URL file:///C:/Users/sarab/Desktop/DI/di-javascript/src/06-modules/index.html. 'file:' URLs are treated as unique security origins.

2. Importar sumar de operations.js sin llaves.

Error:
SyntaxError: The requested module './operations.js' does not provide an export named 'default'

Después de comprobar los errores se vuelve a dejar el código correcto.*/
console.log("Ejercicio 7: ");

console.log("Errores comprobados y corregidos");


/*8. Crea validators/ con email.js y phone.js, cada uno exportando su función
de validación, y un index.js que las re-exporte.*/
console.log("Ejercicio 8: ");

console.log(validarEmail("ana@correo.com"));
console.log(validarTelefono("666123456"));


// RETO

/*9. Mini aplicación de tareas.*/
console.log("Ejercicio 9: ");

agregar("Estudiar módulos");
agregar("Hacer ejercicios");
agregar("Hacer commit");

completar("Hacer ejercicios");

const tareasPendientes = pendientes();

console.log(`Pendientes: ${tareasPendientes.length}`);

tareasPendientes.forEach(tarea => {
  console.log(`- ${tarea.titulo}`);
});


// Comprobar que listar() devuelve una copia

const copia = listar();

copia.push({
  titulo: "Tarea falsa",
  completada: false
});

console.log(`Pendientes después de modificar la copia: ${pendientes().length}`);