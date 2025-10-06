export function validateWeight(weight){
    const peso = Number(weight);
        if (!Number.isFinite(peso)) {
            throw new Error("El valor del peso debe ser un número válido");
        }

        if (peso < 0) {
            throw new Error("El peso no puede ser negativo");
        }

        return peso;
}