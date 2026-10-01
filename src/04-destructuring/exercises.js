//Básicos
/*1. Dado el objeto persona con nombre, edad y ciudad, extrae nombre y edad 
en variables y muéstralas.*/
console.log("Ejercicio 1: ");

const persona = {
  nombre: "Sara",
  edad: 34,
  ciudad: "Sotrondio"
};

const { nombre, edad } = persona;

console.log(nombre);
console.log(edad);

/*2. Dado producto = { nombre: "Teclado", precio: 49.99 }, extrae sus propiedades 
renombrándolas a nombreProducto y precioFinal.*/
console.log("Ejercicio 2: ");

const producto = {
  nombre: "Teclado",
  precio: 49.99
};

const { nombre: nombreProducto, precio: precioFinal } = producto;

console.log(nombreProducto);
console.log(precioFinal);

/*3. Dado config = { tema: "oscuro" }, extrae tema e idioma, con "es" como 
valor por defecto para idioma.*/
console.log("Ejercicio 3: ");

const config = {
  tema: "oscuro"
};

const { tema, idioma = "es" } = config;

console.log(tema);
console.log(idioma);

/*4. Dado el array ["manzana", "pera", "plátano", "naranja"], extrae los dos 
primeros en fruta1 y fruta2 y guarda el resto en un nuevo array con rest.*/
console.log("Ejercicio 4: ");

const frutas = ["manzana", "pera", "plátano", "naranja"];

const [fruta1, fruta2, ...restoFrutas] = frutas;

console.log(fruta1); // manzana
console.log(fruta2); // pera
console.log(restoFrutas); // ["plátano", "naranja"]

/*5. Intercambia los valores de dos variables sin variable auxiliar.*/
console.log("Ejercicio 5: ");

let a = 100;
let b = 200;

[a, b] = [b, a];

console.log(a); // 200
console.log(b); // 100  

/*6. Extrae el color "azul" del array anidado en una sola sentencia.*/
console.log("Ejercicio 6: ");

const colores = ["rojo", ["verde", "azul", "amarillo"]];

const [, [, azul]] = colores;

console.log(azul);

//Para pensar
/*7. Escribe mostrarUsuario({ nombre, rol = "visitante" }) que reciba un objeto 
y desestructure en los parámetros.*/
console.log("Ejercicio 7: ");

function mostrarUsuario({ nombre, rol = "visitante" }) {
  console.log(`${nombre} (${rol})`);
}

mostrarUsuario({ nombre: "Ana", rol: "admin" });
mostrarUsuario({ nombre: "Luis" });

/*8. De esta respuesta, extrae status, el primer usuario, el resto de usuarios 
y total en una única desestructuración anidada.*/
console.log("Ejercicio 8: ");

const respuesta = {
  status: 200,
  datos: {
    usuarios: ["Ana", "Luis", "Marta"],
    total: 3
  }
};

const {
  status,
  datos: {
    usuarios: [primerUsuario, ...restoUsuarios],
    total
  }
} = respuesta;

console.log(status);
console.log(primerUsuario);
console.log(restoUsuarios);
console.log(total);

/*9. Dado un usuario con nombre, email y password, usa rest en objetos para obtener 
un nuevo objeto usuarioSeguro que contenga todo menos password. Comprueba con 
console.log que el original no se ha modificado.*/
console.log("Ejercicio 9: ");

const usuario = {
  nombre: "Sara",
  email: "sara@email.com",
  password: "1234"
};

const { password, ...usuarioSeguro } = usuario;

console.log(usuarioSeguro);
console.log(usuario);

//Reto
/*10. Escribe resumirPedido(pedido) que, usando desestructuración en los parámetros 
con valores por defecto, devuelva una cadena con el resumen del pedido.*/
console.log("Ejercicio 10: ");

function resumirPedido({
  cliente: { nombre = "Cliente anónimo" } = {},
  lineas = [],
  envio: { ciudad = "desconocida" } = {}
}) {
  return `${nombre}: ${lineas.length} líneas, envío a ${ciudad}`;
}

const pedido1 = {
  cliente: { nombre: "Ana" },
  lineas: ["Teclado", "Ratón", "Monitor"],
  envio: { ciudad: "Oviedo" }
};

const pedido2 = {
  cliente: { nombre: "Luis" },
  lineas: ["Cable"]
};

const pedido3 = {
  cliente: {},
  lineas: []
};

console.log(resumirPedido(pedido1));
console.log(resumirPedido(pedido2));
console.log(resumirPedido(pedido3));
