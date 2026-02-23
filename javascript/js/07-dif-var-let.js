'use strict'

/*Ejercicio 1  == son iguales, cumple primer if*/
var numero = 12
if (numero =='12'){
    console.log('pasa')
}

/*Ejercicio 2 === estrictamente iguales, no cumple */
var numero = 12
if (numero ==='12'){
    console.log('pasa')
}

var numero = 12
if (numero !='12'){
    console.log('pasa') /*si pasa */
}

/*Ejercicio 3 var y let*/
var numero = 40;
console.log(numero);

if(true){
    var numero = 50;
    console.log(numero); //valor da 50, recoge el ultimo numero que encuentra.
}
    console.log(numero);//aunque este fuera del if{} sigue dando 50, al ser el  ultimo var numero que encuentra.

/*la diferencia entre let y var , es que con var definimos una variable global y con let a nivel de bloque{} */

var texto ='curso js con Emilio';
if(true){
    let texto='Master de desarrollo web';
    console.log(texto) /*el resultado es 'Master,...', esta dentro del bloque {}donde esta let */
}
    console.log(texto) /*el resultado es 'curso js,..'esta fuera del bloque {}, manda la primera let */