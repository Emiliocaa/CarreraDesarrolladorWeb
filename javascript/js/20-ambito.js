'use strict'

function holamundo(texto){
    var hola_mundo ='hola';

    console.log(texto);
    console.log(hola_mundo);
    console.log(numero.toString());//tosting()nos transforma un number en un string. Podemos comprobar si es string poniendo typeof. console.log(typeof numero.tostring())

}

var texto = 'hola mundo soy una variable global';
var numero = 25;

holamundo(texto);

//si invocamos una variable dentro de una función da error, ya que no esta definida en el documento, solo dentro de la funcion y da error
