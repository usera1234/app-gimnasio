export function validateName(nombre) {
  if (typeof nombre !== "string") {
    throw new Error("El nombre del ejercicio debe ser texto");
  }

  const name = nombre.trim();

  if (name.length < 2) {
    throw new Error("El nombre del ejercicio tiene que tener al menos 2 caracteres");
  } else if (name.length > 30) {
    throw new Error("El nombre del ejercicio tiene que tener menos de 30 caracteres");
  }

  // (Si querés, acá podrías agregar el check de dígitos: if (/[0-9]/.test(name)) throw...)
  return name;
}
