export function validateSeries(series){
    const serie = Number(series);
        if (!Number.isFinite(serie)) {
            throw new Error("El valor de la cantidad de series debe ser un numero valido")
        }

        if (!Number.isInteger(serie)) {
            throw new Error("La cantidad de series debe ser un número entero");
        }

        if (serie < 0) {
            throw new Error("La cantidad de series no puede ser negativa")
        }

        return series;
}