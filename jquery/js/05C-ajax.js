$(document).ready(function() {

  // Load
   //$("#datos").load("https://reqres.in/");//load esto es una peticion ajax q hace q se carge la pagina en este div...(se carga solo el html)

  // Get y Post

/*function load() {
  $.get("https://reqres.in/api/users", { page: 2 }, function(response){ //$.get es una peticion ajax y 
 
    response.data.forEach((element, index) => { //response.data. es donde estan los usuarios hago el foreach
        $("#datos").append("<p>" + element.first_name + " " + element.last_name + "</p>"); //append guardo el nombre y apellido en el div datos
    });
});
}*/

function load() {
    $.ajax({
      url: "https://reqres.in/api/users",
      page: 2,
      method: "GET",
      headers: {
        "x-api-key": "reqres-free-v1",
        "Accept": "application/json"
      },
      success: function(response) {
        response.data.forEach((element) => {
          $("#datos").append("<p>" + element.first_name + " " + element.last_name + "</p>");
        });
      },
      error: function(xhr, status, error) {
        console.error("Error al obtener usuarios:", status, error);
      }
    });
  }

load();

$("#formulario").submit(function(e) { //#formulario selecciono el formulario .submit capturo el evento ,con el parametro e manejo la información del evento
e.preventDefault(); //preventDefault hace q no me redirija a la pagina de action q tiene el formulario

var usuario = {
    name: $('input[name="name"]').val(), //recojo el input 
    web: $('input[name="web"]').val()
};

//post

/*$.post($(this).attr("action"), usuario, function(response){//$.post peticion ajax ..this hace referencia al formulario y con attr me permite elegir el atributo 
      //usuario es el json ,los datos los toma response el parametro del calLback
      console.log(response);
    }).done(function(){//.done Capturar cuando la petición a tenido éxito y ha terminado
      alert("Usuario añadido correctamente");
    });*/

     //ESTA ES LA MEJOR FORMA 

     $.ajax({ //$.ajax metodo para usar ajax {} porqe es un json
      type: 'POST', //el tipo de petición q voy a hacer
      headers: {
        "x-api-key": "reqres-free-v1",
        "Accept": "application/json"
      },
      url: $(this).attr("action"), //le indico la url q voy a enviar la petición
      data: usuario, //los datos q voy a enviar
      beforeSend: function() { //beforeSend hace q antes de q se envien los datos etc.. haga una accion
          console.log("Enviando usuario...");
      },
      success: function(response) { //success en el caso de q todo vaya correcto
          console.log(response);
          $("#datos").append("<p>" + response.name + " " + response.web + "</p>");
      },
      error: function() { //error si hay algun error
          console.log("A ocurrido un error");
      },
      timeout: 1000 //los segundos q quiero q tarde
  });

  return false; //para q no me redirija a la direccion del action cuando clickeo el submit

});

});