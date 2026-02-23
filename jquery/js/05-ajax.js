/*
 * EXPLICACIÓN PASO A PASO DE AJAX CON JQUERY
 * -----------------------------------------
 * AJAX permite actualizar partes de una página web sin tener que recargarla por completo.
 * Aquí usamos JSONPlaceholder, una API de prueba, para evitar errores de bloqueo (CORS).
 */

$(document).ready(function () {
    // PASO 1: Confirmamos que jQuery y el script se han cargado correctamente.
    console.log("jQuery cargado. Usando JSONPlaceholder para evitar bloqueos de CORS.");

    /**
     * PASO 2: DEFINICIÓN DE LA FUNCIÓN PARA CARGAR DATOS (PETICIÓN GET)
     * El método GET se usa para SOLICITAR información al servidor.
     */
    function loadUsers() {
        // Mostramos un mensaje temporal para que el usuario sepa que algo está pasando.
        $("#datos").html("Cargando usuarios...");

        // Usamos $.get(url, callback)
        // 1. La URL es el endpoint de la API que nos da los usuarios.
        // 2. La función callback se ejecuta SOLO cuando el servidor responde con éxito.
        $.get("https://jsonplaceholder.typicode.com/users", function (response) {

            // Si hay éxito, vaciamos el mensaje de "Cargando..."
            $("#datos").html("");

            // PASO 3: PROCESAR LA RESPUESTA
            // 'response' es un Array de objetos que el servidor nos ha enviado.
            // Recorremos cada objeto (usuario) con un forEach.
            response.forEach((element) => {
                // Por cada usuario, añadimos (append) un párrafo con su nombre y email al div #datos.
                $("#datos").append("<p><strong>" + element.name + "</strong> - " + element.email + "</p>");
            });

            console.log("Usuarios cargados correctamente.");

        }).fail(function () {
            // Si la petición falla (por falta de internet o un AdBlock), ejecutamos el .fail()
            $("#datos").html("Error crítico: Probablemente un bloqueador de anuncios (AdBlock) está impidiendo la conexión.");
            console.error("La petición GET ha fallado.");
        });
    }

    // PASO 4: Llamamos a la función nada más cargar la página.
    loadUsers();

    /**
     * PASO 5: ENVIAR DATOS AL SERVIDOR (PETICIÓN POST)
     * El método POST se usa para ENVIAR información nueva al servidor.
     */
    $("#formulario").submit(function (e) {
        // Evitamos que el formulario recargue la página (comportamiento por defecto de HTML).
        e.preventDefault();

        // PASO 6: RECOGER LOS DATOS DEL FORMULARIO
        // Creamos un objeto con los valores que el usuario escribió en los inputs.
        var nombre = $('input[name="name"]').val().trim(); // Capturamos el nombre
        var trabajo = $('input[name="job"]').val().trim(); // Capturamos el trabajo

        // VALIDACIÓN: Verificamos que ambos campos tengan datos
        if (nombre === '' || trabajo === '') {
            alert('Por favor, rellena todos los campos (Nombre y Trabajo) antes de enviar.');
            return false; // Detenemos el envío
        }

        var usuario = {
            title: nombre,
            body: trabajo
        };

        console.log("Enviando datos al servidor:", usuario);

        // Usamos $.post(url, datos, callback)
        // 1. Enviamos el objeto 'usuario' a la URL de destino.
        $.post("https://jsonplaceholder.typicode.com/posts", usuario, function (response) {

            // El servidor simula que ha guardado el usuario y nos devuelve lo que "creó".
            console.log("Servidor responde con éxito:", response);

            // PASO 7: ACTUALIZAR LA INTERFAZ CON EL NUEVO DATO
            // Usamos .prepend() para poner el nuevo registro al principio de la lista.
            $("#datos").prepend("<p style='color:blue;'><b>Nuevo registro (Simulado):</b> " + response.title + " (" + response.body + ")</p>");

            // Limpiamos los campos del formulario para poder escribir otro.
            $('input[name="name"]').val('');
            $('input[name="job"]').val('');

        }).fail(function () {
            // Si hay un error en el envío, avisamos al usuario.
            alert("Error al enviar. Revisa la consola y tu AdBlock.");
        });

        // Retornamos false como doble seguridad para no recargar la página.
        return false;
    });

});