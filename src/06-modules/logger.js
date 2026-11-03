export default function log(mensaje) {
  console.log(`[${new Date().toISOString()}] ${mensaje}`);
}