'use strict'

/*las funciones de callback son funciones q se pasan como argumentos (parametros) a otras funciones no llevan nommbre por eso lo de anonimas y se ejecutan despues de q cierto proceso o tarea se complete */

function sumame (numer1, numer2,sumaYmuestra, sumaPorDos, callback){
    var suma = numer1+numer2;
    sumaYmuestra(suma);
    sumaPorDos(suma);
    callback();
    return suma ;
}

//en este ejemplo se invoca una funcion con dos funciones de parametro.
//dato es suma
sumame(4,6,function(dato){
    console.log('la suma es:',dato);
},
function(dato){
    console.log('la suma por dos es:',(dato*2));
}
);

//Mismo planteamiento pero simplificado.
//FUNCION FLECHA puede agregar los callbacks de esta forma:

var res = sumame(4, 6,dato=>{
    console.log('la suma es:',dato);
},//la coma me genera un espacio.
    dato =>{console.log('la suma por dos es:'(datos*2));
},
()=>{
    console.log('sin parametro');
}
);
console.log(res);


