# Ejercicios de Pruebas Unitarias con Jest

Este proyecto contiene dos ejercicios de pruebas unitarias utilizando Jest.

Despliegue en Vercel: `pruebas-jest.vercel.app`.

Incluye un `index.html` con un formulario para probar la función introduciendo valores (`src/index.html`).

## 📋 Contenido

1. **Ejercicio isUpperCase** - Función de prueba del tutorial de 4Geeks
2. **Ejercicio Teorema de Pitágoras** - Cálculo de cateto en triángulo rectángulo

---

## 🛠️ Requisitos previos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

---

## 🚀 Ejecutar los tests

1. Instala las dependencias:

```bash
npm install
```

2. Para ejecutar todos los tests:

```bash
npm test
```

3. Para ejecutar un test específico:

```bash
# Solo isUpperCase
npm test isUpperCase

# Solo pitagoras
npm test pitagoras
```

---

## 📚 Ejercicio 1: isUpperCase

### Descripción
Función que verifica si una cadena está completamente en mayúsculas.

### Ubicación
- **Función**: `src/jsUpperCase.js`
- **Tests**: `src/jsUpperCase.test.js`

### Uso
```javascript
isUpperCase('HELLO');  // true
isUpperCase('Hello');  // false
isUpperCase('hello');  // false
isUpperCase(123);      // false
```

### Tests implementados
- ✅ String en mayúsculas (HELLO) → `true`
- ✅ String mixto (Hello) → `false`
- ✅ String en minúsculas (hello) → `false`
- ✅ Valores booleanos → `false`
- ✅ Valores numéricos → `false`

### Referencia
Ejercicio basado en el tutorial de 4Geeks:  
[Cómo crear pruebas unitarias con JavaScript y Jest](https://4geeks.com/es/lesson/como-crear-pruebas-unitarias-con-javascript-y-jest)

---

## 📐 Ejercicio 2: Teorema de Pitágoras

### Descripción
Función que calcula el cateto desconocido de un triángulo rectángulo dadas la hipotenusa y el otro cateto.

**Fórmula**: `a = √(h² - b²)`

### Ubicación
- **Función**: `src/pitagoras.js`
- **Tests**: `src/pitagoras.test.js`

### Parámetros
- `h` - Hipotenusa del triángulo
- `b` - Cateto adyacente conocido

### Uso
```javascript
pitagoras(5, 4);    // 3
pitagoras(5, 0);    // 5
pitagoras(5, 5);    // 0
pitagoras(-5, 4);   // "Los valores deben ser positivos"
pitagoras(4, 5);    // "La hipotenusa debe ser mayor que el cateto adyacente"
```

### Tests implementados
✅ **Casos válidos:**
- Valores enteros positivos
- Valores decimales positivos
- Cateto adyacente igual a 0
- Hipotenusa igual a cateto adyacente

✅ **Validaciones:**
- Valores negativos
- Hipotenusa menor que cateto adyacente
- Valores no numéricos (string, boolean, object, array)
- Combinaciones de valores positivos y negativos

---

## 📊 Resultados esperados

Al ejecutar `npm test`, deberías ver todos los tests en verde:

```
PASS  src/jsUpperCase.test.js
PASS  src/pitagoras.test.js

Test Suites: 2 passed, 2 total
Tests:       18 passed, 18 total
```

---

## 📁 Estructura del proyecto

```
📦 proyecto-jest/
├── 📂 node_modules/
├── 📂 src/
│   ├── jsUpperCase.js
│   ├── jsUpperCase.test.js
│   ├── pitagoras.js
│   └── pitagoras.test.js
├── package.json
├── package-lock.json
└── README.md
```

---

## 👨‍💻 Autor

Javier García Pons
