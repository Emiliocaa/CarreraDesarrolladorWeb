'use strict'

window.addEventListener('load', ()=>{

    /*ready() es un metodo q permite la activacion del codigo js una vez q el arbol DOM este cargado 
    $(document) me dice q voy a trabajar con js*/
    $(document).ready(function(){
        console.log('esta todo listo');
    });

    //selector de id
    var rojo = $("#rojo").css("background","red").css("color","white");
    console.log(rojo);

    $("#amarillo").css("background","yellow").css("color","green");

    $("#verde").css("background","green").css("color","white");

    //selectores de clase
    var mi_clase = $('.zebra').css("padding","5px");//le pongo estilos

    $('.sin_borde').click(function(){
        console.log("Click dado!!");
        $(this).addClass('zebra');//toto lo que hagamos en this afecta al elemento padre 
    });

    //Selectores de etiquetas
    var parrafos = $('p').css("cursor","pointer");

    parrafos.click(function(){

        var that = $(this); // se refiere al elemento padre en este

        if(!that.hasClass('grande')){//hasClass lo que hace es buscar si tiene la clase
            that.addClass('grande');
        }else{
            that.removeClass('grande');
        }
    });

    //Selectores de atributo
    $('[title="Google"]').css('background','#ccc');
    $('[title="Facebook"]').css('background','blue');

    //Otros
    $('p,a').addClass('margen-superior');

    var busqueda = $("#elemento2").parent().parent().find('.resaltado');//parent() el padre ul, parent>()el abuelo div, va para aotras find me busca  la clase ne¡ueva
    console.log(busqueda);

});//fin de load