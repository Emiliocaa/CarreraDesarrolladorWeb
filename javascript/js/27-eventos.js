'use strict'

//addEventListener captura(registra) el evento
//load es el evento a registrar que seria cuando carga la pagina en el navegador
//con esto evitamos q en el html tengamos q colocar el script al final del body



window.addEventListener('load',()=>{

    var boton=document.querySelector('#pres');

    function cambiarColor(){
     var bg=boton.style.background;
     if(bg=='green'){
        boton.style.background='red';
     }else{
        boton.style.background='green';
     }
    }
    
    //Evento click
    boton.addEventListener('click',()=> {
        cambiarColor();
    })

    //Evento Mouseover cuando paso por encima del boton
    boton.addEventListener("mouseover", function(){
        boton.style.background ='yellow';

    });

    //Evento mouseout cuando sales de tocar al boton
    boton.addEventListener("mouseout",function(){
        boton.style.background ='#ccc';
    });

    //Evento focus
    //cada vez q me posiciono en el input hace esto
    var input=document.querySelector('#campo_nombre');
    //addEventListener puedo capturar cualquier evento
    input.addEventListener("focus",function(){
        console.log('[focus]estas adentro del input');
    });

    //Evento blur
    //si me salgo del input hace esto
    //addEventListener puedo capturar cualquier evento
    input.addEventListener("blur",function(){
        console.log('[blur]esta fuera del input');
    });

    //Evento keydown
    //me muestra todas las teclas que todo con el teclado
    //String.fromCharCode atrapa algo del teclado y lo convierte a string
    input.addEventListener("keydown", function(event){
        console.log('[keydown]pulsa esta tecla',String.fromCharCode(event.keyCode));
    });

    //Evento keyup
     input.addEventListener("keyup", function(event){
        console.log('[keyup]tecla soltada',String.fromCharCode(event.keyCode));
    });


});//fin del evento load