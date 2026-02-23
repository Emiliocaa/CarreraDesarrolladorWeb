//dada una cadena de texto darle la vuelta e invertir el orden de sus caracteres
//sin usar metodos propios del lenguaje, solo estructuras de control

var texto ='hola programar debe cumplir la prueba tecnica';
var invertido ='';

function invertido (texto){
    //cuando hacemos un for of de un string , automaticamente lo trata comon un array.
    for(const letra of texto){

        invertido = letra + invertido;
    }
    console.log(invertido);
}
