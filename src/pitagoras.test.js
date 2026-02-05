const pitagoras = require('./pitagoras');

test('Calcular con los dos valores enteros positivos', () => {
    const result = pitagoras(5, 4);
    expect(result).toBe(3);
});

test('Calcular con valores enteros negativos', () => {
    const result = pitagoras(-5, -4);
    expect(result).toBe("Los 2 valores deben ser mayores que cero");
});

test('Calcular con cateto adyacente igual a 0', () => {
    const result = pitagoras(5, 0);
    expect(result).toBe("Los 2 valores deben ser mayores que cero");
});

test('Calcular con ambos valores en 0', () => {
    const result = pitagoras(0, 0);
    expect(result).toBe("Los 2 valores deben ser mayores que cero");
});

test('Calcular con hipotenusa igual a cateto adyacente', () => {
    const result = pitagoras(5, 5);
    expect(result).toBe("La hipotenusa debe ser mayor que el cateto adyacente");
});

test('Calcular con hipotenusa menor que cateto adyacente', () => {
    const result = pitagoras(4, 5);
    expect(result).toBe("La hipotenusa debe ser mayor que el cateto adyacente");
});

test ('Calcular con valores decimales positivos', () => {
    const result = pitagoras (5.5, 4.5);
    expect (result).toBeCloseTo (3.16, 2);
});

test ('Calcular con valores decimales negativos', () => {
    const result = pitagoras (-5.5, -4.2);
    expect (result).toBe("Los 2 valores deben ser mayores que cero");
}); 

test ('Calcular con la hipotenusa negativa y el cateto adyacente positivo', () => {
    const result = pitagoras (-5, 4);
    expect (result).toBe("Los 2 valores deben ser mayores que cero");
});

test ('Calcular con la hipotenusa positiva y el cateto adyacente negativo', () => {
    const result = pitagoras (5, -4);
    expect (result).toBe("Los 2 valores deben ser mayores que cero");
});


// Pruebas con valores no numéricos
test ('Calcular con valores no numéricos (object)', () => {
    const result = pitagoras ({5: 'cinco'}, {4: 'cuatro'});
    expect (result).toBe("Los valores deben ser numéricos");
});

test ('Calcular con valores no numéricos (array)', () => {
    const result = pitagoras ([5], [4]);
    expect (result).toBe("Los valores deben ser numéricos");
});

test ('Calcular con valores no numéricos (string)', () => {
    const result = pitagoras ('cinco', 'cuatro');
    expect (result).toBe("Los valores deben ser numéricos");
});

test ('Calcular con algún valor no numérico (boolean)', () => {
    const result = pitagoras (true, 5);
    expect (result).toBe("Los valores deben ser numéricos");
});

test ('Calcular con valores NaN', () => {
    const result = pitagoras (NaN, NaN);
    expect (result).toBe("Los valores deben ser numéricos");
});

test('Calcular con valores undefined', () => {
    const result = pitagoras(undefined, 5);
    expect(result).toBe("Los valores deben ser numéricos");
});

test('Calcular con valores null', () => {
    const result = pitagoras(null, 5);
    expect(result).toBe("Los valores deben ser numéricos");
});