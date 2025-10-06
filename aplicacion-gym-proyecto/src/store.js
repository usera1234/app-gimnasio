// store: maneja la persistencia de datos, recepciona datos del archivo JSON y ofrece funciones para modificar o acceder a esos datos. //

import { readFile, writeFile } from "fs/promises";
import { stringify } from "querystring";
import { validateWeight } from "./validate/ValidateWeight.js";
import { validateSeries } from "./validate/ValidateSeries.js";




const DB_FILE = "ejercicios.JSON";

export async function loadAll() {
  try {
    const text = await readFile(DB_FILE, "utf8");
    const data = JSON.parse(text);
    if (!Array.isArray(data)) throw new Error("El JSON no es un array");
    return data;
  } catch (err) {
    return []; 
  }
}

export async function addExercise(newExercise){
    const exercises = await loadAll(DB_FILE);

    exercises.push(newExercise);
    await writeFile(DB_FILE, JSON.stringify(exercises, null, 2));
}

export async function deleteExercise(exerciseToTakeOut) {
    
    const exercises = await loadAll();

    const newExercisesList = exercises.filter((exercise) => {
        
        const sonIguales = exercise.nombre === exerciseToTakeOut;        
        
        return !sonIguales; 
        });

    await writeFile(DB_FILE, JSON.stringify(newExercisesList, null, 2));
    
}

export async function updateExercise(exerciseToUpdate, propertyToChange, value){
    const exercises = await loadAll();

    const exerciseToFind = exercises.find( (ejercicioDeLaVuelta) => {
        return ejercicioDeLaVuelta.nombre === exerciseToUpdate;
    });    
    if (!exerciseToFind) {
        throw new Error("Ejercicio no encontrado");
    }
    console.log("objeto encontrado")

    try{
        if (propertyToChange === peso) {
            const validatedValue =validateWeight(value)
        } 
        else if (propertyToChange === series){
            const validatedValue = validateSeries(value)
        }
    } catch {} {
        return(error)
    }
    console.log("objeto validado")

    exerciseToFind[propertyToChange] = val

    await saveAll(DB_FILE, JSON.stringify(exercises, null, 2));
}