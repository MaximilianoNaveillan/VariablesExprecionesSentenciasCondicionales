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

const pais = 'Chile';
// pais = 'Argentina';

// console.log(pais); /* ENVIA UN MENSAJE DE ERROR Ya que las constantes no se pueden modificar su valor */

const coleccion_musical = ['Persiana Americana', 'Cuando pase el temblor', 'signos']; // Esta es una colección de datos tipo array (arreglo).
coleccion_musical[2] = 'La ciudad de la furia';
console.table(coleccion_musical);

const grupo_musical = { nombre: 'Soda Stereo', genero: 'rock' };
