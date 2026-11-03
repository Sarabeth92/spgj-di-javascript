export function validarTelefonoEjemplo(tel) {
  return /^\+?\d{9,15}$/.test(tel);
}

export function validarTelefono(telefono) {
  return telefono.length >= 9;
}