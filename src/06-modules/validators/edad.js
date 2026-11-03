export function validarEdad(edad) {
  return Number.isInteger(edad) && edad >= 0 && edad <= 150;
}