const LIMITE = 100;

function validar(valor) {
  return valor > 0 && valor <= LIMITE;
}

function formatear(valor) {
  return valor.toFixed(2);
}

export { LIMITE, validar, formatear };

export const SEPARADOR = "----------------";

export function mayusculas(texto) {
  return texto.toUpperCase();
}

export default function primero(array) {
  return array[0];
}