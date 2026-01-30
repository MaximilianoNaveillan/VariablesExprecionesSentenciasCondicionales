/* Esta variable se puede reescribir */
/* Esta variable se accede de forma global en cualquier bloque de código */
/* Var es una palabra reservada de JavaScript */
/* No se recomienda utilizar en proyectos modernos de código */
/* No se recomienda, ya que la gestión en memoria de las variables var es más costosa en terminos de rendimiento y en la cantidad de tiempo en que dichas variables permanencen activas */

var edad = 30;
console.log(edad); /* Scope Global (alcance de la variable) */

/* Esta variable se puede reescribir */
/* Esta variable también se accede de forma global en cualquier bloque de código */
/* let es una palabra reservada de JavaScript */
/* let es recomendado para variables que cambian su valor */

let nombre = 'Antonio'; /* Scope Global (alcance de la variable) */
nombre = 'Benjamin';
console.log(nombre);

/* Una const no puede modificar un tipo de dato (integer, string, etc.) pero si un objeto, durante la ejecución del programa */
/* Un array es un objeto  */
/* una const debe tener asignada un valor */
// Por definición un tipo (de dato) es cualquier valor que podamos almacenar en memoria, que no sea un objeto
// Una variable const no puede ser modificada siempre cuando corresponda a un tipo, pero si puede modificar un objeto

const pais = 'Chile';
// pais = 'Argentina';

// console.log(pais); /* ENVIA UN MENSAJE DE ERROR Ya que las constantes no se pueden modificar su valor */

const coleccion_musical = ['Persiana Americana', 'Cuando pase el temblor', 'signos']; // Esta es una colección de datos tipo array (arreglo).
coleccion_musical[2] = 'La ciudad de la furia';
console.table(coleccion_musical);

//Objeto clave-valor
const grupo_musical = {
  nombre: 'Soda Stereo',
  genero: 'rock',
};
grupo_musical.genero = 'rock latino';
console.table(grupo_musical);
grupo_musical['genero'] = 'rock';
console.table(grupo_musical);

//Concatenación con +

let saludo = 'hola';
let cantante = 'marcianeke';

console.log(saludo + ' ' + cantante);

//Template literals (forma profesional y recomendada de concatenar)
//para hacer comillas invertidas es Alt Gr + } o Alt + 96
console.log(`Saludos ${cantante} me gusta tu estilo`);

//Otra forma de concatenar (No es de uso cómun)

console.log(saludo.concat(' ', cantante, ' ', 'me gusta tu música'));

//Operaciones Matemáticas y Precedencia
let a = 20;
let b = 15;

console.log(
  `suma: ${a + b} resta:${a - b} multiplicación:${a * b} división:${a / b} módulo:${a % b}`
);

let total = 100000;
let parte = 19;
let porcentaje = (parte * total) / 100;
console.log(`${porcentaje}%`);

function sumar(a, b) {
  return a + b;
}
//problema de tipo
console.log(sumar(22, '33'));
//solución a problema de tipo
console.log(sumar(22, parseInt('33')));

function restar(a, b) {
  return a - b;
}
console.log(restar(66, '33'));

//Precedencia: Es el orden que tiene js para realizar operaciones matemáticas
//La precedencia en js es similar a las precedencias en las matemáticas tradicionales.
/*el orden a respetar es:
 1.Paréntesis ()
 2.Múltiplicación y división * /
 3.Suma y resta

 */

console.log(2 + 2 * 2);
console.log((2 + 2) * 2);

//Operadores de Incremento y Decremento

//Post-incremento (x++)

let x = 2;
console.log('post-incremento', x++);
console.log(x);

//Pre-incremento(++y)

let y = 2;
console.log('pre-incremento', ++y);
console.log(y);

//Conversión de Tipos (Type Coercion)
//Coerción implícita (automática)
console.log(typeof (4 + '4')); //retorna el tipo de dato con el método typeof y el resultado sería string
console.log(4 + '4'); // se concatena
console.log(typeof (4 * '4')); // el resultado sería number
console.log(4 * '4'); //se multiplica

//Js se adapta según el operador.

// Conversión explícita (recomendada)

let numeroTexto = '10';
console.log(typeof numeroTexto);
console.log(typeof Number(numeroTexto)); //conversión explícita
console.log(Number(numeroTexto));
