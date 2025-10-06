// validate: se encarga de decidir si los datos tienen "sentido" o si son validos, para asi filtrarlos para devolver los datos limpios o marcar que hay un error //
import { validateName }   from "./validate/validateName.js";
import { validateSeries } from "./validate/validateSeries.js";
import { validateWeight } from "./validate/validateWeight.js";
import { loadAll } from "./store.js"

const DB_FILE = "ejercicios.JSON";

export function validateExercise(e) {
  const nombre = validateName(e.nombre);
  const peso   = validateWeight(e.peso);
  const series = validateSeries(e.series);

  return { nombre, peso, series };
}
