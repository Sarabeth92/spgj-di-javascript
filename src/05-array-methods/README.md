# 05 · Métodos de arrays

## Básicos

## Ejercicio 1 · Añadir, eliminar y buscar elementos

**Explicación.** Creo un array con cinco nombres. Utilizo `push()` para añadir un elemento al final y `shift()` para eliminar el primero. Después utilizo `includes()` para comprobar si `"Marta"` se encuentra en el array.

```js
const nombres = ["Ana", "Luis", "Marta", "Pedro", "Sara"];

nombres.push("Carlos");
nombres.shift();

console.log(nombres);
console.log(nombres.includes("Marta")); // true
```

**Salida**

```text
["Luis", "Marta", "Pedro", "Sara", "Carlos"]
true
```

---

## Ejercicio 2 · Ordenar sin modificar el original

**Explicación.** Utilizo `toSorted()` para crear dos nuevos arrays ordenados sin modificar `numeros`. Para ordenar de menor a mayor utilizo `a - b` y para ordenar de mayor a menor `b - a`.

```js
const numeros = [4, 1, 9, 3, 7];

const ascendente = numeros.toSorted((a, b) => a - b);
const descendente = numeros.toSorted((a, b) => b - a);

console.log(ascendente);
console.log(descendente);
console.log(numeros);
```

**Salida**

```text
[1, 3, 4, 7, 9]
[9, 7, 4, 3, 1]
[4, 1, 9, 3, 7]
```

---

## Ejercicio 3 · Recorrer un array

**Explicación.** Recorro el mismo array de tres formas diferentes. Primero utilizo un `for` clásico con su índice, después `for...of` para obtener directamente cada elemento y finalmente `forEach()`, que permite recibir tanto el elemento como su índice.

```js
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
```

**Salida**

```text
1
2
3
4
5

1
2
3
4
5

0 1
1 2
2 3
3 4
4 5
```

---

## Ejercicio 4 · Recorrer un array al revés

**Explicación.** Utilizo un `for` clásico empezando por la última posición del array, `length - 1`, y disminuyo el índice hasta llegar a `0`.

```js
const tecnologias = ["HTML", "CSS", "JavaScript", "React"];

for (let i = tecnologias.length - 1; i >= 0; i--) {
  console.log(`Posición ${i}: ${tecnologias[i]}`);
}
```

**Salida**

```text
Posición 3: React
Posición 2: JavaScript
Posición 1: CSS
Posición 0: HTML
```

---

## Ejercicio 5 · Recorrer con `forEach()`

**Explicación.** Utilizo `forEach()` para recorrer todos los nombres del array. En cada vuelta recibo un nombre y muestro un saludo utilizando un template literal.

```js
const personas = ["Ana", "Luis", "Marta", "Pedro"];

personas.forEach((nombre) => {
  console.log(`Hola, ${nombre}`);
});
```

**Salida**

```text
Hola, Ana
Hola, Luis
Hola, Marta
Hola, Pedro
```

---

## Ejercicio 6 · Filtrar números

**Explicación.** Utilizo `filter()` para crear un nuevo array que contiene únicamente los números mayores que `10`. El array `valores` original permanece sin cambios.

```js
const valores = [5, 12, 8, 130, 44];

const mayoresDe10 = valores.filter((numero) => numero > 10);

console.log(mayoresDe10);
console.log(valores);
```

**Salida**

```text
[12, 130, 44]
[5, 12, 8, 130, 44]
```

---

## Ejercicio 7 · Filtrar strings

**Explicación.** Utilizo `filter()` junto con `startsWith("A")` para obtener únicamente los nombres que comienzan por la letra A.

```js
const nombres2 = ["Ana", "Alberto", "Bea", "Carlos"];

const empiezanPorA = nombres2.filter((nombre) => nombre.startsWith("A"));

console.log(empiezanPorA);
console.log(nombres2);
```

**Salida**

```text
["Ana", "Alberto"]
["Ana", "Alberto", "Bea", "Carlos"]
```

---

## Ejercicio 8 · Transformar con `map()`

**Explicación.** Utilizo `map()` para recorrer los números y elevar cada uno al cuadrado. El resultado se guarda en un nuevo array y el original no se modifica.

```js
const numerosCuadrados = [1, 2, 3, 4, 5];

const cuadrados = numerosCuadrados.map((numero) => numero ** 2);

console.log(cuadrados);
console.log(numerosCuadrados);
```

**Salida**

```text
[1, 4, 9, 16, 25]
[1, 2, 3, 4, 5]
```

---

## Ejercicio 9 · Calcular precios con IVA

**Explicación.** Utilizo `map()` para multiplicar cada precio por `1.21`, añadiendo así un 21 % de IVA. Se genera un nuevo array y `precios` permanece intacto.

```js
const precios = [10, 20, 30];

const preciosConIVA = precios.map((precio) => precio * 1.21);

console.log(preciosConIVA);
console.log(precios);
```

**Salida**

```text
[12.1, 24.2, 36.3]
[10, 20, 30]
```

---

## Ejercicio 10 · Convertir strings a mayúsculas

**Explicación.** Utilizo `map()` para aplicar `toUpperCase()` a cada elemento y obtener un nuevo array con todas las palabras en mayúsculas.

```js
const lenguajes = ["html", "css", "javascript"];

const mayusculas = lenguajes.map((lenguaje) => lenguaje.toUpperCase());

console.log(mayusculas);
console.log(lenguajes);
```

**Salida**

```text
["HTML", "CSS", "JAVASCRIPT"]
["html", "css", "javascript"]
```

---

## Para pensar

## Ejercicio 11 · Encadenar `filter()` y `map()`

**Explicación.** Primero utilizo `filter()` para quedarme únicamente con los números pares. Sobre el resultado aplico `map()` para multiplicar cada número por `10`.

```js
const numeros2 = [3, 8, 12, 5, 7, 20];

const resultado = numeros2
  .filter((numero) => numero % 2 === 0)
  .map((numero) => numero * 10);

console.log(resultado);
console.log(numeros2);
```

**Salida**

```text
[80, 120, 200]
[3, 8, 12, 5, 7, 20]
```

---

## Ejercicio 12 · Filtrar, transformar y recorrer

**Explicación.** Primero utilizo `filter()` para obtener los alumnos aprobados. Después utilizo `map()` para crear un array que contiene únicamente sus nombres y finalmente lo recorro con `forEach()` para mostrar un mensaje por cada alumno.

```js
const alumnos = [
  { nombre: "Ana", nota: 7 },
  { nombre: "Luis", nota: 4 },
  { nombre: "Marta", nota: 9 },
];

const aprobados = alumnos
  .filter((alumno) => alumno.nota >= 5)
  .map((alumno) => alumno.nombre);

aprobados.forEach((nombre) => {
  console.log(`Alumno aprobado: ${nombre}`);
});

console.log(alumnos);
```

**Salida**

```text
Alumno aprobado: Ana
Alumno aprobado: Marta
```

---

## Ejercicio 13 · `find()` y `filter()`

**Explicación.** Utilizo `find()` para obtener solamente el primer alumno cuya nota es superior a `8`. En cambio, utilizo `filter()` para obtener todos los alumnos que tienen una nota inferior a `5`.

`find()` se utiliza cuando queremos encontrar solo el primer elemento que cumple una condición. `filter()` se utiliza cuando queremos obtener todos los elementos que cumplen la condición.

```js
const primeroNotaAlta = alumnos.find((alumno) => alumno.nota > 8);

const suspensos = alumnos.filter((alumno) => alumno.nota < 5);

console.log(primeroNotaAlta);
console.log(suspensos);

/* find se utiliza cuando queremos encontrar solo el primer elemento que cumple
una condición. filter se utiliza cuando queremos obtener todos los elementos
que cumplen la condición. */
```

**Salida**

```text
{ nombre: "Marta", nota: 9 }
[{ nombre: "Luis", nota: 4 }]
```

---

## Ejercicio 14 · Calcular un total con `reduce()`

**Explicación.** Utilizo `reduce()` para convertir el array de pedidos en un único valor. En cada vuelta multiplico el precio por la cantidad y lo sumo al acumulador. El acumulador comienza en `0`.

```js
const pedidos = [
  { producto: "Camiseta", precio: 19.99, cantidad: 3 },
  { producto: "Pantalón", precio: 39.5, cantidad: 1 },
  { producto: "Gorra", precio: 12, cantidad: 2 },
];

const total = pedidos.reduce((acumulador, pedido) => {
  return acumulador + pedido.precio * pedido.cantidad;
}, 0);

console.log(total);
console.log(pedidos);
```

**Salida**

```text
123.47
```

---

## Ejercicio 15 · Ordenación con `sort()`

**Explicación.** Sin una función de comparación, `sort()` ordena los valores como cadenas de texto y no numéricamente. Por eso `10` aparece antes que `2`. Utilizo `toSorted()` para realizar la prueba sin modificar el array original y `a - b` para conseguir una ordenación numérica correcta.

```js
/* Predicción:
[1, 10, 2, 21]

sort() sin una función de comparación ordena los valores como cadenas de texto,
por lo que no realiza una ordenación numérica.
*/

const numeros3 = [10, 1, 21, 2];

console.log(numeros3.toSorted());
console.log(numeros3.toSorted((a, b) => a - b));

console.log(numeros3);
```

**Predicción**

```text
[1, 10, 2, 21]
```

**Salida**

```text
[1, 10, 2, 21]
[1, 2, 10, 21]
[10, 1, 21, 2]
```

---

## Reto

## Ejercicio 16 · Inventario con métodos de arrays

**Explicación.** Utilizo diferentes métodos de arrays para obtener la información del inventario sin utilizar bucles manuales.

Con `filter()` y `map()` obtengo los nombres de los productos agotados. Con `reduce()` calculo el valor total del inventario multiplicando precio por stock. Con `map()` y `toSorted()` obtengo los nombres ordenados alfabéticamente sin modificar el inventario.

Para las categorías utilizo `map()` para obtenerlas y `filter()` junto con `indexOf()` para eliminar las repetidas. Finalmente, `every()` comprueba si todos los precios son mayores que `0` y `some()` comprueba si existe al menos un producto agotado.

```js
const inventario = [
  { nombre: "Teclado", precio: 49.99, stock: 12, categoria: "periféricos" },
  { nombre: "Ratón", precio: 19.99, stock: 0, categoria: "periféricos" },
  { nombre: "Monitor", precio: 199, stock: 4, categoria: "pantallas" },
  { nombre: "Cable HDMI", precio: 8.5, stock: 0, categoria: "cables" },
  { nombre: "Webcam", precio: 59, stock: 7, categoria: "periféricos" },
];

// Productos agotados
const agotados = inventario
  .filter((producto) => producto.stock === 0)
  .map((producto) => producto.nombre);

console.log(agotados);

// Valor total del inventario
const valorTotal = inventario.reduce((total, producto) => {
  return total + producto.precio * producto.stock;
}, 0);

console.log(valorTotal);

// Nombres ordenados alfabéticamente
const nombresOrdenados = inventario
  .map((producto) => producto.nombre)
  .toSorted();

console.log(nombresOrdenados);

// Categorías sin repetir
const categorias = inventario
  .map((producto) => producto.categoria)
  .filter((categoria, indice, array) => array.indexOf(categoria) === indice);

console.log(categorias);

// Comprobar precios y stock
const preciosPositivos = inventario.every((producto) => producto.precio > 0);
const algunoAgotado = inventario.some((producto) => producto.stock === 0);

console.log(preciosPositivos, algunoAgotado);

// Comprobar que el original sigue intacto
console.log(inventario);
```

**Salida**

```text
["Ratón", "Cable HDMI"]
1808.88
["Cable HDMI", "Monitor", "Ratón", "Teclado", "Webcam"]
["periféricos", "pantallas", "cables"]
true true
```

El último `console.log(inventario)` muestra el array original sin modificar.
