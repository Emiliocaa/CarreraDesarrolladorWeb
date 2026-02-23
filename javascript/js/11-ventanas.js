'use strict'

//ALERTAS

alert('Hola estamos aprendiendo js');
alert('esta es una ventana de alerta');

//CONFIRMACION

confirm('¿estas seguro de querer continuar?');//me muestra una ventanita de confirmación donde se puede poner aceptar o cancelar.

var mi_resultado = confirm('¿estas seguro de querer continuar?');//me muestra una ventanita de confirmación donde se puede poner aceptar o cancelar.La variable se guarda el valor de aceptar o rechazar, true or false.

//INGRESAR DATOS
//Prompt siempre devuelve un string.
var resultado = parseInt(prompt("¿que edad tienes?"));//me muestra una ventanita para copletar . Esta ventana siempre devuelve un string, texto, aunque pongamos un número. Con parseInt convertimos el string en Number.
console.log(resultado); 

