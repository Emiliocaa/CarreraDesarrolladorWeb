var nombre = 'Ronaldo el fenomeno';

//split() lo que hace es convertir nombre en un array,
var cambio = nombre.replace('el fenomeno', 'es Cr7').toUpperCase().split(' ');

console.log(cambio);

//join(' ') lo que hace es convertirlo otra vez en un string, y (' ') hace que no se separen por comas las palabras
var cambio = nombre.replace('el fenomeno', 'es Cr7').toUpperCase().split(' ').join(' ');

console.log(cambio);