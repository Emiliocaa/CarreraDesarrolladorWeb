'use strict'

/*FUNCION SALUDO */
function saludo(){
    return 'Hola soy Emilio Casañ'
}
console.log(saludo(),saludo())

/*FUNCION CALCULADORA */
//CASO 1
function calculadora (numero1,numero2){
    console.log('suma:'+(numero1+numero2));
}

calculadora(2,2);

//CASO 2
//el tercer valor ya indica falso por lo que no es necesario volver a renombrarlo 
function calculadora (numero1,numero2,mostrar=false){
    console.log('suma:'+(numero1+numero2));
}

calculadora(2,2);

//CASO 3
// mostrar=false es un parametro opcional ya tiene algo por defecto.

function calculadora (numero1,numero2,mostrar=false){
    if(mostrar==false){
         console.log('suma:'+(numero1+numero2));
    }else{
        document.write('suma:'+(numero1+numero2));
    } 
}
//si le doy a aceptar me guarda un true, cancelar false.
var x=confirm('elige si lo muestro en pantalla o en consola');

if (x){
   calculadora(2,2,true);//este valor true predomina sobre el false de la definicion de la función. 
}else{
    calculadora(2,2);
}
