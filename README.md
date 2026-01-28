# 🧪 Guía Paso a Paso: Fundamentos de JavaScript

**Variables · Strings · Operadores · Incrementos · Conversión de Tipos**

Esta demo está diseñada para **introducir los fundamentos esenciales de JavaScript**, entendiendo no solo _qué hace el código_, sino _por qué se comporta así_. La guía sigue un enfoque **100% práctico**, usando la consola del navegador.

---

## 🎯 Objetivo de la Demo

Al finalizar esta guía, serás capaz de:

- Declarar variables usando `var`, `let` y `const`
- Entender las diferencias entre ellas
- Concatenar strings de distintas formas
- Realizar operaciones matemáticas correctamente
- Comprender la precedencia de operadores
- Diferenciar entre `x++` y `++x`
- Identificar y controlar la conversión de tipos en JavaScript

---

## ⏱️ Tiempo Estimado

🕛 **30 minutos**

---

## 📂 Estructura del Proyecto

```text
.
├── index.html      # Archivo para ejecutar la demo
├── script.js       # Código JavaScript paso a paso
└── README.md       # Esta guía
```

---

## 🧩 Paso 1: Configurar el archivo `index.html`

Este archivo se utilizará únicamente para **cargar el script** y observar los resultados en la consola.

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Fundamentos de JavaScript</title>
  </head>
  <body>
    <h1>Fundamentos de JavaScript</h1>

    <script src="script.js"></script>
  </body>
</html>
```

📌 Todo lo que hagamos se visualizará con `console.log()`.

---

## 🧱 Paso 2: Declaración de Variables (`var`, `let`, `const`)

Trabajaremos ahora en el archivo `script.js`.

---

### 🔹 Usando `var` (forma antigua)

```javascript
var edad = 30;
console.log(edad);
```

🧠 Características:

- Tiene **scope global o de función**
- Puede redeclararse
- No se recomienda en código moderno

---

### 🔹 Usando `let`

```javascript
let nombre = 'Ana';
nombre = 'María';
console.log(nombre);
```

🧠 Características:

- Scope de **bloque** `{}`
- Puede reasignarse
- Recomendado para variables que cambian

---

### 🔹 Usando `const`

```javascript
const pais = 'Chile';
console.log(pais);
```

🧠 Características:

- No puede reasignarse
- Scope de bloque
- Ideal para valores constantes

🚫 Esto genera error:

```javascript
pais = 'Argentina';
```

---

## 🧵 Paso 3: Concatenación de Strings

Unir texto es una tarea muy común en JavaScript.

---

### 🔹 Concatenación con `+`

```javascript
let saludo = 'Hola';
let usuario = 'Carlos';

console.log(saludo + ' ' + usuario);
```

---

### 🔹 Template Literals (recomendado)

```javascript
console.log(`Hola ${usuario}`);
```

🧠 Ventajas:

- Más legible
- Permite expresiones
- Usa backticks `` ` ``

---

## ➕ Paso 4: Operaciones Matemáticas y Precedencia

JavaScript respeta las reglas matemáticas tradicionales.

---

### 🔹 Operaciones básicas

```javascript
let a = 10;
let b = 5;

console.log(a + b); // suma
console.log(a - b); // resta
console.log(a * b); // multiplicación
console.log(a / b); // división
```

---

### 🔹 Precedencia de operadores

```javascript
console.log(10 + 5 * 2); // 20
console.log((10 + 5) * 2); // 30
```

🧠 La multiplicación tiene prioridad sobre la suma.

---

## 🔼 Paso 5: Operadores de Incremento y Decremento

---

### 🔹 Post-incremento (`x++`)

```javascript
let x = 5;
console.log(x++); // 5
console.log(x); // 6
```

👉 Primero se usa el valor, luego se incrementa.

---

### 🔹 Pre-incremento (`++x`)

```javascript
let y = 5;
console.log(++y); // 6
```

👉 Primero se incrementa, luego se usa el valor.

---

## 🔄 Paso 6: Conversión de Tipos (Type Coercion)

JavaScript puede convertir tipos **automáticamente** o de forma **intencional**.

---

### 🔹 Coerción implícita (automática)

```javascript
console.log(5 + '5'); // "55"
console.log(5 * '2'); // 10
```

🧠 JavaScript intenta adaptarse según el operador.

---

### 🔹 Conversión explícita (recomendada)

```javascript
let numeroTexto = '10';

console.log(Number(numeroTexto) + 5); // 15
console.log(String(100)); // "100"
console.log(Boolean(1)); // true
```

---

## 🚫 Errores Comunes

❌ Confiar en la coerción implícita sin entenderla

❌ Usar `var` sin necesidad

❌ Olvidar paréntesis en operaciones matemáticas

---

## 🧪 Desafío Final

👉 Realiza lo siguiente:

1. Declara una variable `precio` y otra `descuento`
2. Calcula el precio final
3. Muestra el resultado usando template literals

💡 Pista:

```javascript
const precioFinal = precio - descuento;
console.log(`El precio final es ${precioFinal}`);
```

---

## ✅ Conclusión

Estos fundamentos son la base de **todo el desarrollo en JavaScript**. Dominar variables, operadores y tipos es clave antes de avanzar a:

- Condicionales
- Bucles
- Funciones
- Programación Orientada a Objetos

📘 Si entiendes esta demo, estás listo para el siguiente nivel 🚀
