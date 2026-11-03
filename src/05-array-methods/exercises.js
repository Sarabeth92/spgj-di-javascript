//Básicos

/*1. Declara un array con al menos cinco nombres de personas. Añade uno al final,
elimina el primero y comprueba con includes() si existe un nombre concreto.*/
console.log("Ejercicio 1: ");

const nombres = ["Ana", "Luis", "Marta", "Pedro", "Sara"];

nombres.push("Carlos");
nombres.shift();

console.log(nombres);
console.log(nombres.includes("Marta")); // true


/*2. Ordena [4, 1, 9, 3, 7] de forma ascendente y descendente sin mutar el original.*/
console.log("Ejercicio 2: ");

const numeros = [4, 1, 9, 3, 7];

const ascendente = numeros.toSorted((a, b) => a - b);
const descendente = numeros.toSorted((a, b) => b - a);

console.log(ascendente);
console.log(descendente);
console.log(numeros);


/*3. Crea un array con los números del 1 al 5 y muéstralos de tres formas:
con un for clásico, con for...of y con forEach mostrando también el índice.*/
console.log("Ejercicio 3: ");

const numeros1a5 = [1, 2, 3, 4, 5];

// for clásico
for (let i = 0; i < numeros1a5.length; i++) {
  console.log(numeros1a5[i]);
}

// for...of
for (const numero of numeros1a5) {
  console.log(numero);
}

// forEach
numeros1a5.forEach((numero, indice) => {
  console.log(indice, numero);
});


/*4. Recorre ["HTML", "CSS", "JavaScript", "React"] con un for clásico
al revés e imprime Posición X: Valor.*/
console.log("Ejercicio 4: ");

const tecnologias = ["HTML", "CSS", "JavaScript", "React"];

for (let i = tecnologias.length - 1; i >= 0; i--) {
  console.log(`Posición ${i}: ${tecnologias[i]}`);
}


/*5. Dado ["Ana", "Luis", "Marta", "Pedro"], recórrelo con forEach
e imprime un saludo para cada nombre.*/
console.log("Ejercicio 5: ");

const personas = ["Ana", "Luis", "Marta", "Pedro"];

personas.forEach(nombre => {
  console.log(`Hola, ${nombre}`);
});


/*6. Dado [5, 12, 8, 130, 44], usa filter para obtener solo los mayores que 10.*/
console.log("Ejercicio 6: ");

const valores = [5, 12, 8, 130, 44];

const mayoresDe10 = valores.filter(numero => numero > 10);

console.log(mayoresDe10);
console.log(valores);


/*7. Dado ["Ana", "Alberto", "Bea", "Carlos"], filtra los que empiecen
por la letra A.*/
console.log("Ejercicio 7: ");

const nombres2 = ["Ana", "Alberto", "Bea", "Carlos"];

const empiezanPorA = nombres2.filter(nombre => nombre.startsWith("A"));

console.log(empiezanPorA);
console.log(nombres2);


/*8. Dado [1, 2, 3, 4, 5], usa map para obtener los cuadrados.*/
console.log("Ejercicio 8: ");

const numerosCuadrados = [1, 2, 3, 4, 5];

const cuadrados = numerosCuadrados.map(numero => numero ** 2);

console.log(cuadrados);
console.log(numerosCuadrados);


/*9. Dado [10, 20, 30], usa map para calcular cada precio
con el 21 % de IVA incluido.*/
console.log("Ejercicio 9: ");

const precios = [10, 20, 30];

const preciosConIVA = precios.map(precio => precio * 1.21);

console.log(preciosConIVA);
console.log(precios);


/*10. Dado ["html", "css", "javascript"], usa map para pasar
cada palabra a mayúsculas.*/
console.log("Ejercicio 10: ");

const lenguajes = ["html", "css", "javascript"];

const mayusculas = lenguajes.map(lenguaje => lenguaje.toUpperCase());

console.log(mayusculas);
console.log(lenguajes);

//Para pensar

/*11. Dado [3, 8, 12, 5, 7, 20], quédate con los pares y multiplícalos
por 10 encadenando filter y map en una sola expresión.*/
console.log("Ejercicio 11: ");

const numeros2 = [3, 8, 12, 5, 7, 20];

const resultado = numeros2
  .filter(numero => numero % 2 === 0)
  .map(numero => numero * 10);

console.log(resultado);
console.log(numeros2);


/*12. Filtra los alumnos con nota mayor o igual a 5, obtén un array solo
con sus nombres y recórrelo imprimiendo Alumno aprobado: NOMBRE.*/
console.log("Ejercicio 12: ");

const alumnos = [
  { nombre: "Ana", nota: 7 },
  { nombre: "Luis", nota: 4 },
  { nombre: "Marta", nota: 9 }
];

const aprobados = alumnos
  .filter(alumno => alumno.nota >= 5)
  .map(alumno => alumno.nombre);

aprobados.forEach(nombre => {
  console.log(`Alumno aprobado: ${nombre}`);
});

console.log(alumnos);


/*13. Usa find para obtener el primer alumno con nota superior a 8
y filter para obtener todos los que suspenden.*/
console.log("Ejercicio 13: ");

const primeroNotaAlta = alumnos.find(alumno => alumno.nota > 8);

const suspensos = alumnos.filter(alumno => alumno.nota < 5);

console.log(primeroNotaAlta);
console.log(suspensos);

/* find se utiliza cuando queremos encontrar solo el primer elemento que cumple
una condición. filter se utiliza cuando queremos obtener todos los elementos
que cumplen la condición. */


/*14. Dado un array de pedidos con precio y cantidad, calcula el importe
total con reduce. Recuerda pasar el valor inicial.*/
console.log("Ejercicio 14: ");

const pedidos = [
  { producto: "Camiseta", precio: 19.99, cantidad: 3 },
  { producto: "Pantalón", precio: 39.5, cantidad: 1 },
  { producto: "Gorra", precio: 12, cantidad: 2 }
];

const total = pedidos.reduce((acumulador, pedido) => {
  return acumulador + pedido.precio * pedido.cantidad;
}, 0);

console.log(total);
console.log(pedidos);


/*15. Predice qué imprime console.log([10, 1, 21, 2].sort()) antes de ejecutarlo.
Explica por qué el resultado no está ordenado numéricamente y escribe
la versión correcta.*/
console.log("Ejercicio 15: ");

/* Predicción:
[1, 10, 2, 21]

sort() sin una función de comparación ordena los valores como cadenas de texto,
por lo que no realiza una ordenación numérica.
*/

const numeros3 = [10, 1, 21, 2];

console.log(numeros3.toSorted());
console.log(numeros3.toSorted((a, b) => a - b));

console.log(numeros3);

//Reto

/*16. Resuelve los diferentes apartados del inventario utilizando
métodos de arrays y sin bucles manuales.*/
console.log("Ejercicio 16: ");

const inventario = [
  { nombre: "Teclado", precio: 49.99, stock: 12, categoria: "periféricos" },
  { nombre: "Ratón", precio: 19.99, stock: 0, categoria: "periféricos" },
  { nombre: "Monitor", precio: 199, stock: 4, categoria: "pantallas" },
  { nombre: "Cable HDMI", precio: 8.5, stock: 0, categoria: "cables" },
  { nombre: "Webcam", precio: 59, stock: 7, categoria: "periféricos" }
];

// Productos agotados
const agotados = inventario
  .filter(producto => producto.stock === 0)
  .map(producto => producto.nombre);

console.log(agotados);


// Valor total del inventario
const valorTotal = inventario.reduce((total, producto) => {
  return total + producto.precio * producto.stock;
}, 0);

console.log(valorTotal);


// Nombres ordenados alfabéticamente
const nombresOrdenados = inventario
  .map(producto => producto.nombre)
  .toSorted();

console.log(nombresOrdenados);


// Categorías sin repetir
const categorias = inventario
  .map(producto => producto.categoria)
  .filter((categoria, indice, array) => array.indexOf(categoria) === indice);

console.log(categorias);


// Comprobar precios y stock
const preciosPositivos = inventario.every(producto => producto.precio > 0);
const algunoAgotado = inventario.some(producto => producto.stock === 0);

console.log(preciosPositivos, algunoAgotado);


// Comprobar que el original sigue intacto
console.log(inventario);