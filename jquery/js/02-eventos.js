
//sirve para asegurar q el codigo de js q esta dentro de la ffunciión se ejecute solo cuando el DOM de la pagina este completamente cargado y liisto p ser manipulado
$(document).ready(function(){

    //MouseOver y MouseOut codigo forma 1 no optima
    var caja = $("#caja");

    caja.mouseover(function(){
        $(this).css("background","red");
    });

    caja.mouseout(function(){
        $(this).css("background", "green");
    });

    //Mouseover y mouseout codigo forma 2 optima
     var caja = $("#caja");
     function cambiaRojo() { 
        $(this).css("background","red");
      }
      function cambiaVerde() {
        $(this).css("background","green");
      }
      //Hover
      caja.hover(cambiaRojo, cambiaVerde);

      //Click, Doble click
      //si hago click hace esto
      caja.click(function(){

        $(this).css("background","blue").css("color","white");
      });

      //si hago un doble click hace esto

      caja.dblclick(function(){

        $(this).css("background","pink").css("color","yellow");
      });

      //Focus y blur
      var nombre = $("#nombre");
      var datos = $("#datos");

      nombre.focus(function(){
        $(this).css("border", "2px solid green");
      });

      nombre.blur(function(){
        $(this).css("border", "1px solid #ccc");
        datos.text($(this).val()).show();//recogemos this, ed, nombre , recogemos el valor y lo mostramos en datos.y hace el display visible
         });

        //Mousedown y Mouseup
        datos.mousedown(function(){//cuando se este presionando el raton
            $(this).css("border-color","gray");

        });

        datos.mouseup(function(){//cuando dejo de apretar el raton
            $(this).css("border-color","black");

        });

      //Mousemove
      $(document).mousemove(function(){
          $('body').css("cursor","none");//oculto el cursor el raton
          $("#sigueme").css("left", event.clientX).css("top",event.clientY);
      });
    

});//fin del evento load