// 1. Crear arrays
console.log("1. Crear arrays");

const frutas = ["manzana", "pera", "naranja"];

console.log(frutas);
console.log(Array.isArray(frutas)); // true


// 2. Array.from()
console.log("2. Array.from()");

const letras = Array.from("Hola");

console.log(letras);


// 3. Añadir y eliminar elementos
console.log("3. Añadir y eliminar");

const nombres = ["Ana", "Luis"];

nombres.push("Marta");
console.log(nombres);

nombres.pop();
console.log(nombres);

nombres.unshift("Pedro");
console.log(nombres);

nombres.shift();
console.log(nombres);


// 4. splice()
console.log("4. splice()");

const colores = ["rojo", "verde", "azul"];

colores.splice(1, 1);

console.log(colores);


// 5. slice()
console.log("5. slice()");

const numeros = [10, 20, 30, 40, 50];

const parte = numeros.slice(1, 3);

console.log(parte);
console.log(numeros);


// 6. concat()
console.log("6. concat()");

const a = [1, 2];
const b = [3, 4];

const unidos = a.concat(b);

console.log(unidos);


// 7. join()
console.log("7. join()");

const tecnologias = ["HTML", "CSS", "JavaScript"];

console.log(tecnologias.join(" - "));


// 8. Buscar elementos
console.log("8. Buscar elementos");

const animales = ["perro", "gato", "loro", "gato"];

console.log(animales.indexOf("gato"));
console.log(animales.lastIndexOf("gato"));
console.log(animales.includes("loro"));


// 9. find()
console.log("9. find()");

const usuarios = [
  { nombre: "Ana", edad: 28 },
  { nombre: "Luis", edad: 17 },
  { nombre: "Marta", edad: 32 }
];

const menor = usuarios.find(usuario => usuario.edad < 18);

console.log(menor);


// 10. map()
console.log("10. map()");

const precios = [10, 20, 30];

const conIVA = precios.map(precio => precio * 1.21);

console.log(conIVA);
console.log(precios);


// 11. filter()
console.log("11. filter()");

const edades = [12, 18, 25, 15, 30];

const mayores = edades.filter(edad => edad >= 18);

console.log(mayores);


// 12. reduce()
console.log("12. reduce()");

const valores = [1, 2, 3, 4, 5];

const suma = valores.reduce((total, numero) => total + numero, 0);

console.log(suma);


// 13. every() y some()
console.log("13. every() y some()");

const notas = [5, 7, 8, 4];

console.log(notas.every(nota => nota >= 5)); // false
console.log(notas.some(nota => nota >= 5));  // true


// 14. Ordenar sin modificar el original
console.log("14. toSorted()");

const desordenados = [4, 1, 9, 3, 7];

const ordenados = desordenados.toSorted((a, b) => a - b);

console.log(ordenados);
console.log(desordenados);


// 15. forEach()
console.log("15. forEach()");

const lenguajes = ["Java", "JavaScript", "C"];

lenguajes.forEach(lenguaje => {
  console.log(lenguaje);
});


// 16. for...of
console.log("16. for...of");

for (const lenguaje of lenguajes) {
  console.log(lenguaje);
}


// 17. Encadenar métodos
console.log("17. Encadenar métodos");

const numeros2 = [1, 2, 3, 4, 5, 6];

const resultado = numeros2
  .filter(numero => numero % 2 === 0)
  .map(numero => numero * 10);

console.log(resultado);