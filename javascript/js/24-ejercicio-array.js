'use strict'

/*
1.pida 6 numero por pantalla e ingresalos en un array */

/*2.mostrar el array entero (todos los elementos en el cuerpo de la pagina y en la consola)*/


/*3.invertir su orden y mostrarlo*/

/*4.ordenarlo y mostrarlo*/

/*5.cuantos elementos tiene el array*/

/*6.busqueda de un valor introducido por el usuario q nos diga si lo encuentra y su indice (se valorara el uso de funciones)*/

//empezando creando las variables iniciales del programa. array vacio y contador en 1.
var array = [];
var i=1;

//Creamos una funcion para mostrar el array punto 2
function mostrar(array, opcional = ''){
    document.write('<h1>edades de personas'+opcional+'</h1>');
    document.write('<ul>');
        //utilizamos for in , en variable estan la posicion de los elementos del array
        for(let variable in array){
            document.writeln('<li>'+array[variable]+'</li>');
        }

    document.write('</ul>');

    if(opcional === ''){
        console.log(array);
    }
}

//introducimos los 6 numeros y los colocamos en el array,punto 1
do{
    var elemento=parseInt(prompt('ingrese una edad(solo numeros mayores  a 0,1'));
    if(elemento > 0){
        array.push(elemento);
        i++;
    }

} while(i <= 6);

//invocamos a la funcion punto 2
mostrar(array);

//Punto 3 ordernamos invertido el array, para ello generamos una nueva variable que recoja la nueva condición.

var array_invertido = array.reverse();
mostrar(array_invertido, 'invertido');

//Punto 4 ordenamos de menor a mayor

var array_ordenado =array.sort(function(a,b){return a-b});
mostrar(array_ordenado,'ordenado');

//punto 5 contar el numero de elementos del array

document.write('Cantidad de elementos'+array.length);

//punto 6 buscar elemento en el array

do{
    var edad=parseInt(prompt('ingrese una edad a buscar(solo numeros mayores a 0'),1);

}while(isNaN(edad) || edad <=0);//mientras no sea un numero y menor que 0

var busqueda = array.findIndex(element => element === edad);

if(busqueda > 0){
    document.write('<h1>la edad de '+edad+'si se ha encontrado, es en la posición'+busqueda+'</h1>');
}else{
    document.write('<h1>la edad de'+edad+'no se ha encontrado</h1>');
}



 

 