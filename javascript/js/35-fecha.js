'use strict'

var fecha = new Date(); //con esto tengo el  objeto fecha saco la fecha y hora

console.log(fecha);

var year = fecha.getFullYear();
var mes = fecha.getMonth()+1;
var dia = fecha.getDate();
var hora = fecha.getHours();
var minutos = fecha.getMinutes();
var segundos =fecha.getSeconds();

console.log(mes);

var textoHora = `
    El año es:${year}
    El mes es:${mes}
    El dia es:${dia}
    El hora es:${hora}
    ${minutos} minutos
    ${segundos} segundos
`;

console.log(textoHora);

console.log(Math.ceil(Math.random()*10));//obtenemos un numro  aleatorio sin decimales.