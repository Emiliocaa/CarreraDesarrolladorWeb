//Multiplicar un numero dado

//Definimos las variables necesarias
var numero = 5;

var resultado;

//console.log('tabla del:'+ numero);
//vamos a utilizar interpolacion de variables
//  \n es un salto de linea para la terminal, node
var multiplicacion =`Tabla del ${numero} \n`;

//Definimos la función. la logica que buscamos conseguir con las variables definidas
function tablademultiplicar(numero){
    for (let i=1; i<=10; i++){
        resultado = (i*numero);
        //console.log(i+'x'+numero+'=', resultado)
        //+= es un acumulador , muestra todo mientras se cumpla
        multiplicacion +=`${i} x ${numero} = ${resultado} \n`;
    }

    return multiplicacion;
}

//Invocamos a la función. le llamamos para que  ejecute la función
console.log(tablademultiplicar(numero));