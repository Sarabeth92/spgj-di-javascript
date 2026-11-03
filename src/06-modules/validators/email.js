export function validarEmailEjemplo(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validarEmail(email) {
  return email.includes("@");
}