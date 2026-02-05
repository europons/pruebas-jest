// FUNCIÓN QUE CALCULA EL CATETO OPUESTO DE UN TRIÁNGULO RECTÁNGULO DADO EL CATETO ADYACENTE Y LA HIPOTENUSA 
// h --> hipotenusa, b --> cateto adyacente
function pitagoras(h, b) {
    //Validar tipos de datos
    if (typeof h !== "number" || typeof b !== "number" || isNaN(h) || isNaN(b))
        return "Los valores deben ser numéricos";

    //Validar valores
    if (h <= 0 || b <= 0) 
        return "Los 2 valores deben ser mayores que cero";
    if (h <= b) 
        return "La hipotenusa debe ser mayor que el cateto adyacente";
    
    return Math.sqrt(h * h - b * b);
}

module.exports = pitagoras;