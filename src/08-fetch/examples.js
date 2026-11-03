
// 1. Petición GET con then()
console.log("1. GET con then()");

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(usuario => console.log(usuario.name))
  .catch(error => console.error(error.message));


// 2. Petición GET con async/await
console.log("2. GET con async/await");

async function obtenerUsuario(id) {
  try {
    const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const usuario = await respuesta.json();
    console.log(usuario.name);
  } catch (error) {
    console.error(error.message);
  }
}

obtenerUsuario(2);


// 3. Comprobar el estado de la respuesta
console.log("3. Estado HTTP");

async function comprobarRespuesta() {
  const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1");

  console.log("Estado:", respuesta.status);
  console.log("Correcta:", respuesta.ok);
  console.log("Mensaje:", respuesta.statusText);
}

comprobarRespuesta();


// 4. Petición POST (crear datos)
console.log("4. POST");

async function crearUsuario() {
  const nuevoUsuario = {
    name: "Sara",
    email: "sara@example.com"
  };

  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nuevoUsuario)
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    console.log("Usuario creado:", datos);
  } catch (error) {
    console.error(error.message);
  }
}

crearUsuario();


// 5. Petición PUT (actualizar datos)
console.log("5. PUT");

async function actualizarUsuario() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: "Ana" })
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    console.log("Usuario actualizado:", datos);
  } catch (error) {
    console.error(error.message);
  }
}

actualizarUsuario();


// 6. Petición DELETE (eliminar datos)
console.log("6. DELETE");

async function eliminarUsuario() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1", {
      method: "DELETE"
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    console.log("Usuario eliminado correctamente");
  } catch (error) {
    console.error(error.message);
  }
}

eliminarUsuario();
