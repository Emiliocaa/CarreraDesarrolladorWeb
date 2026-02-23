//dado un string y un numero.
//repetir el  string tantas veces como el  numero indique


//forma 1
function repiteme(texto, numero){

    let resultado = '';

    for (let i=1;i<=numero;i++){
        resultado +=texto+' ';
    }
    return resultado;
}
console.log(repiteme('Adrian', 8));

//forma 2
//funcion prototipo ESTO ES SOLO PARA JAVASCRIPT
//aplico el metodo sobre un string...'adrian dario lisciotti

String.prototype.repiteme = function(numero){//todos los string tienen la funcion repiteme
    
    let resultado = '';

    for (let i=1;i<=numero;i++){
        resultado +=this+' '; //this hace referencia al string texto 'adrian dario lisciotti
    }
    return resultado;
}
console.log('adrian dario lisciotti'.repiteme(5));
