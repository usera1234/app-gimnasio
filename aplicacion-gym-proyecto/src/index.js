// Index: nexo entre usuario y aplicacion, interpreta comandos que recibe de la terminal, llama funciones de otros modulos y muestra errores en consola //

import chalk from "chalk";
import { validateExercise } from "./validate.js";
import { loadAll, addExercise, deleteExercise, updateExercise } from "./store.js";

async function main(nombre, series, peso){
    const comand = process.argv[2];
    if (comand === "listar"){
        const exercises = await loadAll();

        console.log(chalk.blue("--- Tu Rutina ---"))
        
        exercises.forEach( (exercise) =>{
        console.log(`- ${exercise.nombre}: ${exercise.series} series de ${exercise.peso}kg`);
        console.log(chalk.blue("-----------------"));

        })   
    }

    else if (comand === "agregar"){
        const notValidExercise = {  
            nombre: process.argv[3],
            peso: process.argv[4],
            series: process.argv[5],
        }
        
        console.log(chalk.yellow("2. Datos capturados sin validar:"), notValidExercise);

        const validExercise = validateExercise(notValidExercise);

        // Si llegamos aquí, la validación no lanzó un error.
        console.log(chalk.yellow("3. Datos validados exitosamente:"), validExercise);

        console.log(chalk.yellow("4. A punto de llamar a addExercise..."));

        await addExercise(validExercise);

        console.log(chalk.green("5. ¡Ejercicio agregado correctamente!"));
    }

    else if (comand === "sacar"){
        const exerciseToTakeOut = process.argv[3];
        
        console.log(chalk.yellow("3. Datos checkeados exitosamente"))

        await deleteExercise(exerciseToTakeOut);

                console.log(chalk.green("5. ¡Ejercicio eliminado correctamente!"));
    }

    else if (comand === "actualizar"){
        const exerciseToUpdate = process.argv[3];
        const propertyToChange = process.argv[4]; 
        const newValue = process.argv[5];

        console.log("ejercicio, propiedad y valor a cambiar hecho")

        await updateExercise(exerciseToUpdate, propertyToChange, newValue)
        console.log("ejercicio actualizado")
    }
}

main().catch( (error) => {
    console.error(error.message);
});

