function _limpiarEspacios(texto) {
  return texto.trim().replace(/\s+/g, " ");
}

function _aMayusculas(texto) {
  return texto.toUpperCase();
}

export {
  _limpiarEspacios as limpiar,
  _aMayusculas as mayusculas,
};