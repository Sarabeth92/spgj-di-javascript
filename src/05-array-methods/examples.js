// ARRAYS

console.log("=== Crear y comprobar arrays ===");

// 1. Crear un array
const frutas = ["manzana", "pera", "naranja"];

console.log(frutas);
console.log(Array.isArray(frutas)); // true


// 2. Añadir y eliminar elementos
console.log("=== Añadir y eliminar ===");

const animales = ["búho", "cuervo"];

animales.push("águila"); // Añade al final
console.log(animales);

animales.pop(); // Elimina el último
console.log(animales);

animales.unshift("halcón"); // Añade al principio
console.log(animales);

animales.shift(); // Elimina el primero
console.log(animales);


// 3. slice()
console.log("=== slice ===");

const numeros = [10, 20, 30, 40, 50];

const parte = numeros.slice(1, 3);

console.log(parte);   // [20, 30]
console.log(numeros); // El original no cambia


// 4. concat()
console.log("=== concat ===");

const grupo1 = [1, 2];
const grupo2 = [3, 4];

const unidos = grupo1.concat(grupo2);

console.log(unidos); // [1, 2, 3, 4]


// 5. join()
console.log("=== join ===");

const tecnologias = ["HTML", "CSS", "JavaScript"];

console.log(tecnologias.join(" - "));
// HTML - CSS - JavaScript


// 6. Buscar elementos
console.log("=== Buscar elementos ===");

const colores = ["rojo", "verde", "azul"];

console.log(colores.indexOf("verde")); // 1
console.log(colores.includes("azul")); // true
console.log(colores.includes("rosa")); // false


// 7. find()
console.log("=== find ===");

const edades = [15, 17, 20, 25];

const mayor = edades.find(edad => edad >= 18);

console.log(mayor); // 20


// 8. map()
console.log("=== map ===");

const precios = [10, 20, 30];

const dobles = precios.map(precio => precio * 2);

console.log(dobles); // [20, 40, 60]


// 9. filter()
console.log("=== filter ===");

const notas = [4, 7, 3, 8, 5];

const aprobados = notas.filter(nota => nota >= 5);

console.log(aprobados); // [7, 8, 5]


// 10. reduce()
console.log("=== reduce ===");

const valores = [1, 2, 3, 4, 5];

const suma = valores.reduce((total, numero) => total + numero, 0);

console.log(suma); // 15


// 11. every() y some()
console.log("=== every y some ===");

const edadesAlumnos = [18, 20, 25, 30];

console.log(edadesAlumnos.every(edad => edad >= 18)); // true
console.log(edadesAlumnos.some(edad => edad > 25));   // true


// 12. sort()
console.log("=== sort ===");

const desordenados = [5, 2, 10, 1];

desordenados.sort((a, b) => a - b);

console.log(desordenados); // [1, 2, 5, 10]


// 13. forEach()
console.log("=== forEach ===");

const lenguajes = ["Java", "JavaScript", "C"];

lenguajes.forEach(lenguaje => {
  console.log(lenguaje);
});


// 14. for...of
console.log("=== for...of ===");

const mascotas = ["perro", "gato", "conejo"];

for (const mascota of mascotas) {
  console.log(mascota);
}