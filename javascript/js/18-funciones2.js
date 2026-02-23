'use strict'

function calculadora (num1, num2, mostrar=false){
    var resultado = num1+num2;
    if(mostrar){
        pantalla(resultado);
    }else{
        console(resultado);
    }
}

function pantalla(resultado){
    document.write(resultado);
}

function consola(resultado){
    console.log(resultado);
}

calculadora(2,2,true);

//PARAMETROS DE TIPO REST Y SPREAD

//REST,...resto, con estos tres puntos  indicamos que muestre  el resto de elementos que no son 1 ni 2

function listadoDeAnimales(animal1, animal2, ...resto){
    console.log('animal1:'+animal1);
    console.log('animal2:'+animal2);
    console.log('resto:'+resto);
}

listadoDeAnimales('Elefante', 'Leon','Jirafa','Rinoceronte','Cocodrilo');

//SPREAD ,... la variable con un array, sin los ... animal1 seria Tigure y Pantera y animal2 perro, con los ... animal1 es Tigre y animal2 es Pantera

var animales = ['Tigre', 'Pantera'];

listadoDeAnimales(...animales, 'perro','gato','loro');
