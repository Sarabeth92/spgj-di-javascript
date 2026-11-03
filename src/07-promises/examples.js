
// 1. Crear una promesa
console.log("1. Crear una promesa");

const promesa = new Promise((resolve, reject) => {
  const exito = true;

  if (exito) {
    resolve("Operación completada");
  } else {
    reject(new Error("Ha ocurrido un error"));
  }
});

promesa
  .then(resultado => console.log(resultado))
  .catch(error => console.error(error.message));


// 2. Promesa con retardo
console.log("2. Promesa con retardo");

function obtenerDatos() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(["JavaScript", "TypeScript", "React"]);
    }, 500);
  });
}

obtenerDatos().then(datos => console.log(datos));


// 3. then(), catch() y finally()
console.log("3. then(), catch() y finally()");

const operacion = Promise.resolve("Todo correcto");

operacion
  .then(resultado => console.log(resultado))
  .catch(error => console.error(error.message))
  .finally(() => console.log("Proceso terminado"));


// 4. Encadenar promesas
console.log("4. Encadenar promesas");

Promise.resolve(5)
  .then(numero => numero * 2)
  .then(numero => numero + 3)
  .then(resultado => console.log(resultado)); // 13


// 5. Promise.resolve() y Promise.reject()
console.log("5. resolve() y reject()");

Promise.resolve(42)
  .then(numero => console.log(numero));

Promise.reject(new Error("Algo salió mal"))
  .catch(error => console.log(error.message));


// 6. Promise.all()
console.log("6. Promise.all()");

const tarea1 = Promise.resolve("Tarea 1 terminada");
const tarea2 = Promise.resolve("Tarea 2 terminada");

Promise.all([tarea1, tarea2])
  .then(resultados => console.log(resultados));


// 7. Promise.allSettled()
console.log("7. Promise.allSettled()");

Promise.allSettled([
  Promise.resolve("Correcto"),
  Promise.reject(new Error("Falló"))
]).then(resultados => console.log(resultados));


// 8. async / await
console.log("8. async / await");

async function mostrarDatos() {
  const datos = await obtenerDatos();
  console.log(datos);
}

mostrarDatos();


// 9. Manejar errores con try/catch
console.log("9. try/catch");

async function comprobarOperacion() {
  try {
    const resultado = await Promise.reject(new Error("Error de prueba"));
    console.log(resultado);
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Comprobación terminada");
  }
}

comprobarOperacion();


// 10. Esperar varias promesas con async/await
console.log("10. async/await con Promise.all()");

async function cargarTodo() {
  const resultados = await Promise.all([
    Promise.resolve("Usuarios cargados"),
    Promise.resolve("Productos cargados")
  ]);

  console.log(resultados);
}

cargarTodo();


// 11. Promise.race()
console.log("11. Promise.race()");

Promise.race([
  new Promise(resolve => setTimeout(() => resolve("Primera"), 100)),
  new Promise(resolve => setTimeout(() => resolve("Segunda"), 500))
]).then(resultado => console.log(resultado));


// 12. Promise.any()
console.log("12. Promise.any()");

Promise.any([
  Promise.reject(new Error("Falló la primera")),
  Promise.resolve("Segunda correcta")
]).then(resultado => console.log(resultado));
