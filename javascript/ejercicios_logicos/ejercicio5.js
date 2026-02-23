//sacar el porcentaje de un numero

var numero =1000;
var porcentaje = 50;

function sacarporcentaje(porcentaje,numero){

    var resultado = (numero*porcentaje)/100;
    
    console.log('el '+porcentaje+' % de '+numero+' es '+resultado);

}

sacarporcentaje(porcentaje,numero);