// FUNCIÓN DE PRUEBA isUpperCase
function isUpperCase(sentence) {
    if (typeof sentence !== "string") return false; // Si sentence no es string, retorna falso. Asi para los test 4 y 5.
     return (sentence == sentence.toUpperCase());
}

module.exports = isUpperCase;