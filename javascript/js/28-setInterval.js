/*SetInterval es una función que permite ejecutar repetidamente una funcioón cada cierto intervalo de tiempo */
'use strict'

window.addEventListener('load', ()=>{

    var encabezado = document.querySelector('h1');
    var start = document.querySelector('#start');
    var stop = document.querySelector('#stop');
    var tiempo = null;

function intervalo(){
    if(tiempo == null){
    //setInterval itera de forma infinita el tiempo indicado
    tiempo = setInterval(() => {
        if(encabezado.style.background == 'red'){
            encabezado.style.background ='green';
        }else{
            encabezado.style.background = 'red';
        }
        
    }, 1000);//1000 es el intervalo en ms. es un bucle infinito hasta que se cumplen los 1000 ms
    }
}
    start.addEventListener('click',function(){
        intervalo();
    });

    stop.addEventListener('click',function(){
        clearInterval(tiempo);
        tiempo = null;
    });

    /*  //setTimeout itera una vez 
    setTimeout(() => {
        if(encabezado.style.background == 'red'){
            encabezado.style.background ='green';
        }else{
            encabezado.style.background = 'red';
        }
        
    }, 1000);//1000 es el intervalo en ms.*/
});//fin de LOAD