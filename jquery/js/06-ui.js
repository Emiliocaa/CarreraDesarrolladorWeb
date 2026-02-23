$(document).ready(function(){

    //mover elemento por la pagina
    $(".elemento").draggable();

    //Redimensionar redimensiona o sea agranda y achica el elemento
    $(".elemento").resizable();

    //Seleccionar
     //$(".lista-seleccionable").selectable();

    //permite mover los elementos ordenarlos manualmente
    //$(".lista-seleccionable").sortable();

    $(".lista-seleccionable").sortable({

        update:function(event, ui){
            console.log("ha cambiado la lista");
        }
    });

    //Drop
    $("#elemento-movido").draggable();
    $("#area").droppable({
        drop:function(){
            console.log("Has soltado algo dentro de el area")
        }
    });

    //Efectos hay mas en la documentacion
    $("mostrar").click(function(){
        //$(".caja-efectos").toggle("fade");//toggle metodo para lanzar efectos fade
        //$(".caja-efectos").toggle("fadeToggle");//aparece mas suave
        //$(".caja-efectos").toggle("explode");//es como q se desarma y se arma
        //$(".caja-efecctos").toggle("blind");
        //$(".caja-efecctos").toggle("slide");
        //$(".caja-efecctos").toggle("drop");
        //$(".caja-efecctos").toggle("fold");
        //$(".caja-efecctos").toggle("puff");
        //$(".caja-efecctos").toggle("scale");
        $(".caja-efecctos").toggle("shake",4000);//4000 velocidad puedo ponerle slow
    });

    //Tooltip por internet hay mas
    $(document).tooltip();//cuando paso el mouse por un enlace o lo q tenga un title

    //Dialog
    $("#lanzar-popup").click(function(){
        $("#popup").dialog();//me lanza una ventana con lo que dice
    });

    //Datepicker por internet hay mas
    $("#calendario").datepicker();

    //Tabs
    $("#pestanas").tabs();
});
