// BÁSICOS 

// Ejercicio 1
// Crea una promesa que se resuelva con "Hola" al cabo de un segundo (usa setTimeout) y consúmela con then.

console.log("Ejercicio 1: ");

const promesaHola = new Promise(resolve => {
  setTimeout(() => resolve("Hola"), 1000);
});

promesaHola.then(mensaje => console.log(mensaje));


// Ejercicio 2
/* Escribe esperar(ms) que devuelva una promesa resuelta tras ms milisegundos. 
Encadena esperar(500).then(...) para imprimir "medio segundo". */

console.log("Ejercicio 2: ");

function esperar(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

esperar(500).then(() => console.log("medio segundo"));


// Ejercicio 3
/* Crea una promesa que se rechace con new Error("Fallo"). 
Consúmela con catch y añade un finally que imprima "Terminado".

Salida esperada:

Fallo
Terminado*/

console.log("Ejercicio 3: ");

const promesaError = Promise.reject(new Error("Fallo"));

promesaError
  .catch(error => console.log(error.message))
  .finally(() => console.log("Terminado"));


// Ejercicio 4
/* Copia la función obtenerDatos(forzarError) de este apartado y consúmela con async/await 
dentro de un try/catch. Pruébala con true y con false. */

console.log("Ejercicio 4: ");

function obtenerDatos(forzarError = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const datos = ["JS", "TS", "React"];

      if (forzarError || datos.length === 0) {
        reject(new Error("No se encontraron datos"));
        return;
      }

      resolve(datos);
    }, 500);
  });
}

async function probarDatos(forzarError) {
  try {
    const datos = await obtenerDatos(forzarError);
    console.log(datos);
  } catch (error) {
    console.log(error.message);
  }
}

probarDatos(false);
probarDatos(true);


// Ejercicio 5
/* Escribe dividir(a, b) que devuelva una promesa: se resuelve con el cociente y se 
rechaza con un Error si b es 0. */

console.log("Ejercicio 5: ");

function dividir(a, b) {
  return new Promise((resolve, reject) => {
    if (b === 0) {
      reject(new Error("No se puede dividir entre cero"));
    } else {
      resolve(a / b);
    }
  });
}

dividir(10, 2)
  .then(resultado => console.log(resultado))
  .catch(error => console.log(error.message));

dividir(10, 0)
  .then(resultado => console.log(resultado))
  .catch(error => console.log(error.message));


// PARA PENSAR 

// Ejercicio 6
/* Predice el orden de salida antes de ejecutar y explica en un comentario por qué "3" aparece 
antes que "2" aunque ambas líneas se programan “para más tarde”.

console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4"); */

console.log("Ejercicio 6: ");

// Orden esperado: 1, 4, 3, 2.
// Los console.log normales se ejecutan primero.
// Las promesas utilizan la cola de microtareas,
// que tiene prioridad sobre los callbacks de setTimeout.

console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");


// Ejercicio 7
/* Este código imprime undefined. Localiza el error, explícalo en un comentario y corrígelo.

function obtenerId() {
  return Promise.resolve(7);
}
function obtenerUsuario(id) {
  return Promise.resolve({ id, nombre: "Ana" });
}

obtenerId()
  .then(id => {
    obtenerUsuario(id);
  })
  .then(usuario => console.log(usuario)); */

console.log("Ejercicio 7: ");

function obtenerId() {
  return Promise.resolve(7);
}

function obtenerUsuario(id) {
  return Promise.resolve({ id, nombre: "Ana" });
}

// El error original es que falta return dentro de then.
// Sin return, el siguiente then recibe undefined.

obtenerId()
  .then(id => {
    return obtenerUsuario(id);
  })
  .then(usuario => console.log(usuario));


// Ejercicio 8
/* Lanza tres llamadas a esperar de 300, 500 y 800 ms. Mide con Date.now() cuánto tarda 
en total si las esperas en secuencia con await y cuánto si usas Promise.all. 
Anota ambos tiempos en un comentario. */

console.log("Ejercicio 8: ");

async function compararEsperas() {
  let inicio = Date.now();

  await esperar(300);
  await esperar(500);
  await esperar(800);

  console.log("Secuencial:", Date.now() - inicio, "ms");

  inicio = Date.now();

  await Promise.all([
    esperar(300),
    esperar(500),
    esperar(800)
  ]);

  console.log("Paralelo:", Date.now() - inicio, "ms");
}

compararEsperas();

// Tiempos aproximados:
// Secuencial: 1600 ms
// Paralelo: 800 ms
// En paralelo las tres esperas comienzan a la vez.


// Ejercicio 9
/* Escribe conTimeout(promesa, ms) que use Promise.race para rechazar con Error("Tiempo agotado") 
si la promesa no se resuelve antes de ms milisegundos. Pruébala con esperar(1000) y un límite de 500. */

console.log("Ejercicio 9: ");

function conTimeout(promesa, ms) {
  const limite = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Tiempo agotado")), ms);
  });

  return Promise.race([promesa, limite]);
}

conTimeout(esperar(1000), 500)
  .then(() => console.log("Completado"))
  .catch(error => console.log(error.message));


// Ejercicio 10
/* Usa Promise.allSettled con dividir(10, 2), dividir(4, 0) y dividir(9, 3). 
Recorre el resultado e imprime una línea por promesa indicando si se cumplió o 
falló y con qué valor o mensaje. */

console.log("Ejercicio 10: ");

Promise.allSettled([
  dividir(10, 2),
  dividir(4, 0),
  dividir(9, 3)
]).then(resultados => {
  resultados.forEach(resultado => {
    if (resultado.status === "fulfilled") {
      console.log("Cumplida:", resultado.value);
    } else {
      console.log("Fallida:", resultado.reason.message);
    }
  });
});


// RETO 

// Ejercicio 11
/* Simula el procesado de pedidos. Escribe procesarPedido(id) que devuelva una promesa 
con un retardo aleatorio entre 100 y 600 ms y que falle aleatoriamente en un 30 % de los 
casos con Error("Pedido <id> rechazado").

Con ella, escribe procesarTodos(ids) que:

Lance todos los pedidos en paralelo con Promise.allSettled.
Reintente una vez los que hayan fallado.
Devuelva un resumen { ok: [...], fallidos: [...] } con los ids de cada grupo.
const resumen = await procesarTodos([1, 2, 3, 4, 5]);
console.log(resumen);

Ejecuta el reto varias veces: al ser aleatorio, el resumen debe cambiar, pero la suma de ok 
y fallidos debe ser siempre 5. */

console.log("Ejercicio 11: ");

function procesarPedido(id) {
  return new Promise((resolve, reject) => {
    const tiempo = Math.floor(Math.random() * 501) + 100;

    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error(`Pedido ${id} rechazado`));
      } else {
        resolve(id);
      }
    }, tiempo);
  });
}


// Procesar todos los pedidos y reintentar los fallidos.

async function procesarTodos(ids) {
  const resultados = await Promise.allSettled(
    ids.map(id => procesarPedido(id))
  );

  const ok = [];
  const fallidos = [];

  const reintentos = [];

  resultados.forEach((resultado, indice) => {
    const id = ids[indice];

    if (resultado.status === "fulfilled") {
      ok.push(id);
    } else {
      reintentos.push(id);
    }
  });

  const resultadosReintentos = await Promise.allSettled(
    reintentos.map(id => procesarPedido(id))
  );

  resultadosReintentos.forEach((resultado, indice) => {
    const id = reintentos[indice];

    if (resultado.status === "fulfilled") {
      ok.push(id);
    } else {
      fallidos.push(id);
    }
  });

  return { ok, fallidos };
}


// Probar el reto.

async function probarPedidos() {
  const resumen = await procesarTodos([1, 2, 3, 4, 5]);

  console.log(resumen);
  console.log("Total:", resumen.ok.length + resumen.fallidos.length);
}

probarPedidos();
