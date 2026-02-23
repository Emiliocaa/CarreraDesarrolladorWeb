'use strict'


//METODO 1 ARRAY
var nombre = ['adrian', 'maria', 25, true, 'jelinek', 'romina'];

//METODO 2 ARRAY

var lenguaje = new Array('php', 'jquery','bootstrap','javaScript',33,false);

console.log(nombre,lenguaje);
console.log(nombre[2]);

//CANTIDAD DE ELEMENTOS.

console.log(lenguaje.length);


var elemento = parseInt(prompt('¿que elemento del Array quieres?,0'));
if(elemento >=nombre.length){
    alert('introduce un numero menor a:'+nombre.length);
}else{
    document.write(nombre[elemento]);
}

// BUCLE FOR Vamos a mostrar todos los elementos de un Array con un bucle for.

document.write('ELEMENTOS DEL ARRAY');
document.write('<ul>')

for(var i=0; i<nombre.length;i++){
    document.write('<li>'+nombre[i]+'</li>');
}

document.write('</ul>');

//BUCLE FOREACH y viene con una función de callbaks

lenguaje.forEach((elemento) =>{
    document.write('<li>'+elemento+'</li>');
});

//NUEVOS ARRAYS

var damas = ['belen', 'malaspina', 'karina', 'jelinek', 'romian'];
var damas2 = ['ana','maria','sabrina','sol perez','thalia'];

//push agregar elmentos al array.

damas.push('lara crof');//se agrega al final del array.
console.log(damas);

//ARRAY MULTIDIMENSIONALES.

var mujeres = [damas, damas2];

//accedemos al array 1 en la posicion 1

console.log(mujeres[0][1]);//muestra del primer array el primer elemento
console.log(mujeres[1][3]);

//Ejercicio

var elem = '';
while (elem !='terminar'){     /* != significa si no es igual */
    elem = prompt('introduzca un nombre de mujer');
    /*push agregar elementos al array */
    damas.push(elem);
}

/*pop elimina el ultimo elemento de un array en este caso eliminaria el elemento terminar */
damas.pop();

console.log(damas);

/*eliminar del array un elemento en concreto */
/*indexOf nos busca en que numero de caracter se encuentra
al ser un array cada elemtno es como si contara un caracter empezando desde 0 */
var indice = damas.indexOf('karina');//indica la posicion de karina en el array
console.log(indice);
if (indice>-1){

    damas.splice(indice,1);//con plice eliminamos el valor de indice y ademas podemo indicar cuandos elementos podemos eliminar , en este caso 1 solo elemento. 
}

console.log(damas);

/*join convierte el array en un estring separando los elementos con comas */

var damas_string = damas.join();

console.log(damas_string);

/*split(',') convierte una cadena de texto en array */

var cadena = 'texto1,texto2,texto3';
var cadena_array = cadena.split(',');
console.log(cadena_array);

/*sort me ordena el array de forma alfabetica */

console.log(damas.sort());

/*sort numerico */

var numeros = [22,78,1,12,77,18];
let ordenado1 = numeros.sort((a,b) => a-b);//con a-b se ordena de menor a mayor
let ordenado2 = numeros.sort((a,b) => b-a);//con b-a se ordena de mayor a menor

/*reverse me muestra del ultimo elemento hasta el primero */

console.log(damas.reverse());

/*otra forma de recorrer los arrays */
//for of me lanza el elemento y for in me lanza los indices(posiciones)

document.write('<ul>');
/*damax va tomando el la posicion del elemento del array */
for(let damasx in damas){//itera el indice
    document.write('<li>'+damas[damax]+'</li>');
}

for (let damax of damas){//itera el elemento
    document.write('<li>'+damax+'</li>');
}

document.write('</ul>');

/*busqueda elementos dentro de un array
Tiene una funcion de callback */

var busqueda=damas.find(function(dama){
    return dama =='jelinek';
});

/*lo mismo pero con un codigo mas reducido */
var busqueda = damas.find(dama => dama == 'jelinek');

console.log(busqueda);

/*findIndex Otra forma de busqueda, en este caso guarda el indice */

var busqueda = damas.findIndex(dama => dama == 'jelinek');

console.log(busqueda);

/*some es una forma de busqueda y comparacion con array de numero me devuelve un true o false */

var precios = [145, 25, 45, 100, 722, 855];
var busqueda = precios.some(precio => precio >=40);

console.log(busqueda);

