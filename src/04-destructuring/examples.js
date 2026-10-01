// DESESTRUCTURACIÓN

console.log("=== Desestructuración de objetos ===");

// 1. Desestructuración básica de objetos
const persona = {
  nombre: "Laura",
  edad: 25,
  estudiante: true
};

const { nombre, edad, estudiante } = persona;

console.log(nombre);
console.log(edad);
console.log(estudiante);


// 2. Renombrar variables
console.log("=== Renombrar variables ===");

const producto = {
  nombre: "Teclado",
  precio: 49.99
};

const { nombre: nombreProducto, precio: precioFinal } = producto;

console.log(nombreProducto);
console.log(precioFinal);


// 3. Valores por defecto
console.log("=== Valores por defecto ===");

const config = {
  tema: "oscuro"
};

const { tema, idioma = "es" } = config;

console.log(tema);
console.log(idioma);


// 4. Desestructuración anidada
console.log("=== Desestructuración anidada ===");

const empresa = {
  nombre: "Acme",
  direccion: {
    calle: "Gran Vía 1",
    ciudad: "Madrid"
  }
};

const {
  direccion: { calle, ciudad }
} = empresa;

console.log(calle);
console.log(ciudad);


// 5. Rest en objetos
console.log("=== Rest en objetos ===");

const alumno = {
  nombre: "Carlos",
  edad: 22,
  curso: "DAM",
  nota: 8.5
};

const { nombre: nombreAlumno, edad: edadAlumno, ...resto } = alumno;

console.log(nombreAlumno);
console.log(edadAlumno);
console.log(resto);


// DESESTRUCTURACIÓN DE ARRAYS

console.log("=== Desestructuración de arrays ===");

// 6. Desestructuración básica de arrays
const tecnologias = ["HTML", "CSS", "JavaScript", "React"];

const [html, css, js, react] = tecnologias;

console.log(html);
console.log(css);
console.log(js);
console.log(react);


// 7. Omitir posiciones
console.log("=== Omitir posiciones ===");

const colores = ["rojo", "verde", "azul"];

const [, , tercerColor] = colores;

console.log(tercerColor);


// 8. Valores por defecto en arrays
console.log("=== Valores por defecto en arrays ===");

const animales = ["búho"];

const [primerAnimal, segundoAnimal = "cuervo"] = animales;

console.log(primerAnimal);
console.log(segundoAnimal);


// 9. Rest en arrays
console.log("=== Rest en arrays ===");

const numeros = [10, 20, 30, 40, 50];

const [primero, segundo, ...restantes] = numeros;

console.log(primero);
console.log(segundo);
console.log(restantes);


// 10. Intercambiar variables
console.log("=== Intercambiar variables ===");

let a = 1;
let b = 2;

[a, b] = [b, a];

console.log(a);
console.log(b);


// DESESTRUCTURACIÓN EN FUNCIONES

console.log("=== Desestructuración en funciones ===");

// 11. Parámetros de objeto
function saludo({ nombre, edad }) {
  return `Hola, ${nombre}. Tienes ${edad} años.`;
}

console.log(saludo({ nombre: "Ana", edad: 30 }));


// 12. Parámetros de array
function mostrarCoordenadas([x, y]) {
  console.log("X:", x);
  console.log("Y:", y);
}

mostrarCoordenadas([3, 4]);


// 13. Desestructurar el resultado de una función
console.log("=== Retorno de una función ===");

function obtenerPosicion() {
  return {
    lat: 43.36,
    lon: -5.85
  };
}

const { lat, lon } = obtenerPosicion();

console.log(lat);
console.log(lon);