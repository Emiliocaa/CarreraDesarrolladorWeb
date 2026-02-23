//TIPOS DE DATOS
/*
[Booleano]: Representa un valor lófico verdadero o falso. True or false
[Null]: Representa n valor nulo o sin valor. Ejemplo null.
[Indefinido (Undefined)]: Representa una variable que no ha sido asifnada o que no ttiene un valor asifnado. Ejemplo: undefined.
[Number]: Representa un valor numérico. Ejemplo 43.
[BigInt]: Representa enteros mayores que el limite superior que puede representar el tipo de dato Number. Ejemplo: 98789888889898989898898989.
[Cadena (String)]: Representa una secuencia de caracteres. Ejemplo "Hola mundo".
[Objeto]: Representa una colección de datos y/o funcionalidades.Ejemplo {nombre:'Juan', edad: 30}
 */

var numero_entero = 44;
var cadena_de_texto = "Hola Mundo"

/*siempre toma en cuenta las comillas que se pusieron al principio las del medio las lee tal cual se pondria en la pantalla */

var cadena_de_texto2= "Hola 'que' tal";

//booleano

var verdadero = true;
var falso=false;
var mulo=null;
var indefinida=undefined;
var indefinida;

console.log(cadena_de_texto, cadena_de_texto2,indefinida);

/*La siguiente función typeof(indefinida)  nos indica si es un string o un entero, etc */

console.log(typeof(indefinida));

var numero_falso="25";
/*convierto el número a string */
console.log(numero_falso+5); /* Resultado es 255 */
console.log(Number(numero_falso)+5);/*Convierte a número Resultado es 30 */
console.log(parseInt(numero_falso)+5);/*Convierte a un número entero, Rdo es 30 */
console.log(paseFloat(numero_falso)+5,5);/*Convierte a un número decimal */
console.log(String(numero_falso)+5);/*Convierte a string y da 255 */
console.log(typeof(numero_falso)); /*nos indica el tipo de dato */
