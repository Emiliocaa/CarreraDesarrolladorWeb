/*
 * Este código JavaScript utiliza la librería jQuery para manipular elementos HTML.
 */
$(document).ready(function(){ // Se ejecuta cuando el DOM (Document Object Model) está completamente cargado.

    function reloadLinks(){ // Define una función para recargar y actualizar los enlaces.

        $('a').each(function(index){ // Itera sobre cada elemento <a> (enlace) en la página.

            var that = $(this); // Almacena una referencia al elemento <a> actual como objeto jQuery.
            var enlace =that.attr("href"); // Obtiene el valor del atributo "href" (la URL) del enlace actual.
       
            that.attr('target', '_blank'); // Establece el atributo "target" a "_blank" para que el enlace se abra en una nueva pestaña.

            that.text(enlace); // Establece el texto visible del enlace para que sea igual a su propia URL.
        });
    }
    reloadLinks(); // Llama a la función reloadLinks() para aplicar los cambios a los enlaces existentes al cargar la página.

    $('#add_button') // Selecciona el botón con el ID "add_button".
    .removeAttr('disabled') // Elimina el atributo "disabled" del botón, habilitándolo.
    .click(function(){ // Adjunta un evento de clic al botón.
        // Añade un nuevo elemento de lista (<li>) con un enlace al principio del elemento con el ID "menu".
        // La URL del nuevo enlace se obtiene del valor del input con el ID "add_link".
        $('#menu').prepend('<li><a href="'+$("#add_link").val()+'"></a></li>');
        $("#add_link").val(''); // Limpia el campo de entrada con el ID "add_link".
        reloadLinks(); // Vuelve a llamar a reloadLinks() para aplicar los cambios (target="_blank" y texto de URL) al nuevo enlace.
    });
}); // Fin de la función ready().