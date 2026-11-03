// BÁSICOS 

/* 1. Descarga https://jsonplaceholder.typicode.com/users/1 con then e imprime el name y el email del usuario. */

console.log("Ejercicio 1: ");

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(usuario => {
    console.log(usuario.name);
    console.log(usuario.email);
  })
  .catch(error => console.error(error.message));


/* 2. Reescribe el ejercicio anterior con async/await, validando response.ok 
y capturando errores con try/catch. Pruébalo después con users/999: debe mostrar un mensaje de error HTTP, 
no romper la página. */

console.log("Ejercicio 2: ");

async function buscarUsuario(id) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const usuario = await response.json();
    console.log(usuario.name, usuario.email);
  } catch (error) {
    console.error(error.message);
  }
}

buscarUsuario(1);
buscarUsuario(999);


/* 3. Escribe obtenerJson(url) que encapsule fetch, la comprobación de ok y el .json(). 
Reutilízala en el resto de ejercicios. */

console.log("Ejercicio 3: ");

async function obtenerJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  return await response.json();
}


/* 4. Descarga /posts, quédate con los de userId = 1 y devuelve un array con sus títulos en mayúsculas. */

console.log("Ejercicio 4: ");

async function obtenerTitulos() {
  try {
    const posts = await obtenerJson("https://jsonplaceholder.typicode.com/posts");

    const titulos = posts
      .filter(post => post.userId === 1)
      .map(post => post.title.toUpperCase());

    console.log(titulos);
    return titulos;
  } catch (error) {
    console.error(error.message);
  }
}

obtenerTitulos();


/* 5. Envía un POST a /posts con un objeto { title, body, userId } y muestra el id que devuelve la respuesta.
Salida esperada:
101
*/

console.log("Ejercicio 5: ");

async function crearPost() {
  const nuevoPost = {
    title: "Mi primer post",
    body: "Aprendiendo Fetch API",
    userId: 1
  };

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nuevoPost)
    });

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const datos = await response.json();
    console.log(datos.id);
  } catch (error) {
    console.error(error.message);
  }
}

crearPost();


// PARA PENSAR

/* 6. Descarga los productos de https://fakestoreapi.com/products y calcula con reduce el 
precio total de los que tienen category igual a "electronics". */

console.log("Ejercicio 6: ");

async function calcularElectronica() {
  try {
    const productos = await obtenerJson("https://fakestoreapi.com/products");

    const total = productos
      .filter(producto => producto.category === "electronics")
      .reduce((suma, producto) => suma + producto.price, 0);

    console.log("Total electrónica:", total);
    return total;
  } catch (error) {
    console.error(error.message);
  }
}

calcularElectronica();


/* 7. Descarga usuarios y posts en paralelo con Promise.all. Devuelve un array de objetos 
{ userName, postsCount } ordenado de forma descendente por postsCount. */

console.log("Ejercicio 7: ");

async function contarPosts() {
  try {
    const [usuarios, posts] = await Promise.all([
      obtenerJson("https://jsonplaceholder.typicode.com/users"),
      obtenerJson("https://jsonplaceholder.typicode.com/posts")
    ]);

    const resultado = usuarios.map(usuario => {
      return {
        userName: usuario.name,
        postsCount: posts.filter(post => post.userId === usuario.id).length
      };
    });

    resultado.sort((a, b) => b.postsCount - a.postsCount);

    console.log(resultado);
    return resultado;
  } catch (error) {
    console.error(error.message);
  }
}

contarPosts();


/* 8. Descarga /comments, filtra los que contengan "qui" en body (sin distinguir mayúsculas), 
pasa email a minúsculas y ordena por postId ascendente y, a igualdad, por email ascendente. */

console.log("Ejercicio 8: ");

async function filtrarComentarios() {
  try {
    const comentarios = await obtenerJson("https://jsonplaceholder.typicode.com/comments");

    const resultado = comentarios
      .filter(comentario => comentario.body.toLowerCase().includes("qui"))
      .map(comentario => {
        return {
          ...comentario,
          email: comentario.email.toLowerCase()
        };
      })
      .sort((a, b) => {
        return a.postId - b.postId || a.email.localeCompare(b.email);
      });

    console.log(resultado);
    return resultado;
  } catch (error) {
    console.error(error.message);
  }
}

filtrarComentarios();


/* 9. Ejecuta estas dos peticiones y explica en un comentario por qué una entra en el catch directamente 
y la otra no, aunque ambas “fallan”:

fetch("https://jsonplaceholder.typicode.com/posts/999999");
fetch("https://este-dominio-no-existe.invalid/posts"); */

console.log("Ejercicio 9: ");

// La primera devuelve un error HTTP 404, pero fetch no rechaza la promesa.
// La segunda falla por un error de red, por eso entra directamente en catch.

fetch("https://jsonplaceholder.typicode.com/posts/999999")
  .then(response => {
    console.log("Estado HTTP:", response.status);
    console.log("Respuesta correcta:", response.ok);
  })
  .catch(error => console.error(error.message));

fetch("https://este-dominio-no-existe.invalid/posts")
  .then(response => console.log(response.status))
  .catch(error => console.error("Error de red:", error.message));


// RETO 

/* 10. Lleva los datos a la página, no solo a la consola. En src/08-fetch/index.html añade un 
botón <button id="recargar">Recargar</button> y una lista <ul id="usuarios"></ul>. En exercises.js:

Escribe renderizarUsuarios() que muestre "Cargando..." en la lista, descargue /users y pinte un <li> 
por usuario con su nombre y su email.
Si la petición falla, la lista debe mostrar el mensaje de error en lugar de quedarse vacía.
Conecta el botón con addEventListener("click", renderizarUsuarios) y llama a la función una vez al cargar.
Pista: en el apartado de promesas tienes un ejemplo muy parecido, renderizarUsuarios, 
en la sección de async/await. */

console.log("Ejercicio 10: ");

async function renderizarUsuarios() {
  const lista = document.getElementById("usuarios");

  lista.textContent = "Cargando...";

  try {
    const usuarios = await obtenerJson("https://jsonplaceholder.typicode.com/users");

    lista.innerHTML = "";

    usuarios.forEach(usuario => {
      const li = document.createElement("li");
      li.textContent = `${usuario.name} - ${usuario.email}`;
      lista.appendChild(li);
    });
  } catch (error) {
    lista.textContent = `Error: ${error.message}`;
  }
}

document.getElementById("recargar").addEventListener("click", renderizarUsuarios);

renderizarUsuarios();
