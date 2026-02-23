//buscar palabra de tal frase y decir cuantas vees se repite
//la palabra y la frase deben ser parametros de una funcion

var frase = 'Hola uo uso php todo el dia , y a la noche uso javascript, dia tras dia';

var palabra = 'dia';
var contador = 0;

function buscar(frase, palabra){
        //g significa global ,lo q indica que la expresion debe encontrar todas las coincidencias en la cadena , no solo la primera.
        //i significa insensible a mayusculas y minusculas
        // /[!,.-]/ reemplaza todo lo que encuentre igual,por '' vacio.
        //Primero limpiamos la frase
        var customizar = frase.toLowerCase().replace(/[!,.-]/gi, '');
        //Segundo la convertimos en un Array
        var array = customizar.split(' ');

        for (let i=0; i<array.length;i++){

            if(array[i] === palabra){
                contador++;
            }
        }
        console.log(array);
        console.log(palabra, 'se repite', contador, 'veces');
}

buscar(frase, palabra);