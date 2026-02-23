'use strict'

//transformacion de texto.

var numero = 25;
var texto1 ='  bienvenido al curso js curso genial  ';
var texto2 ='ES MUY BUEN CURSO';

var dato = numero.toString();
console.log(typeof dato);

dato = texto1.toLocaleUpperCase(); //poner en mayusculas
dato = texto2.toLocaleLowerCase();//poner en minusculas
console.log(dato);

//CALCULAR LONGITUD leght

var nombre1 = 'Adri';
console.log(nombre1.length); //nos da resultado 4 caracteres

var nombre1 = '';
console.log(nombre1.length);//nos da resultado 0 caracteres

var nombre2 = ['romina','malaspina'];
console.log(nombre2.length);//nos da la longitud del array ,2 unidades

//CONCATENAR-UNIR TEXTOS contat()

var textoTotal = texto1.concat('Holaholahola');
console.log(textoTotal);

var textoTotal = texto1.concat(texto2);
console.log(textoTotal);

var textoTotal = texto1.concat(texto2+' que bueno');
console.log(textoTotal);

//indexOf nos busca en que numero de caracter se encuentra hasta pa primera palabra curso que encuentra.
var busqueda = texto1.indexOf('curso');
console.log(busqueda);

//lastIndexOf si hay dos palabras iguales nos busca la ultima palabra. Si no existe la palabra nos muestra un signo - 

var busqueda = texto1.lastIndexOf('curso');
console.log(busqueda);

//search lo mismo nos busca donde esta la palabra. Cuantos caracteres hay hasta encontrar la palabra

var busqueda = texto1.search('curso');
console.log(busqueda);

//match('') me busca la palabra y detalla con un array con el numero en el que se encuentra la palabra y el resto de texto.Me busca la primera palabra coincidente y lo detalla

var busqueda = texto1.match('curso');
console.log(busqueda);

//match(//g) me busca las palabras coincidentes, tantas como encuentra y las coloca en un array y nos indica el numero que encuentra.

var busqueda = texto1.match(/curso/g);
console.log(busqueda);

//substr(14,5) despues del caracter 14 me muestra los siguienttes 5 caracterres q hay.

var busqueda = texto1.substr(16,5);
console.log(busqueda);

//charAt me saca la letra caraccter que le indico.

var busqueda = texto1.charAt(42);
console.log(busqueda);

//startsWith me devuelve un true pero es p buscar solo la primera palabra del texto si esta al principio sin espacios.

var busqueda = texto1.startsWith('bienvenido');
console.log(busqueda);

//endsWith me devuelve un true pero es para buscar solo la ultima palabra del texto,

var busqueda = texto1.endsWith('genial');
console.log(busqueda);

//includes me devuelve true si encuentra la palabra.

var busqueda = texto1.includes('js');
console.log(busqueda);

//replace reemplaza la palabra

var busqueda = texto1.replace('js', 'Angular');
console.log(busqueda);

//slice me devuelve el texto a partir del caracter 14, en este caso

var busqueda = texto1.slice(14, 22);
console.log(busqueda);

//split() convierte el texto en un array. () convierte todo el texto en un array. ('') cada caracter es un elemento del array.(' ')con comillas separadas hacer un array de cada palabra completa, los espacios son un elemento, para eliminar los espacios tenemos que utilizar la función trim().

var busqueda = texto1.split(); 
console.log(busqueda);

//trim() me quita los espacios sobrantes por delante o por detras.

var busqueda = texto1.trim().split(' ');
console.log(busqueda);






