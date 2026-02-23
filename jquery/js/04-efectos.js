/*
 * Este script de jQuery demuestra varios efectos de animación para elementos HTML.
 */
$(document).ready(function(){ // Se ejecuta cuando el DOM está completamente cargado y listo para interactuar.

    var caja = $("#caja"); // Selecciona el elemento con el ID "caja" y lo almacena en la variable 'caja' para facilitar su uso.

    $("#mostrar").hide(); // Oculta inicialmente el botón o elemento con el ID "mostrar".

    $("#ocultar").click(function(){ // Cuando se hace clic en el botón o elemento con el ID "ocultar":
        $(this).hide(); // Oculta el propio botón "ocultar" que fue clickeado.
        $("#mostrar").show(); // Muestra el botón o elemento con el ID "mostrar".

        // Efecto: slideUp()
        // Este método oculta el elemento seleccionado deslizando su altura hacia arriba, creando un efecto de "plegado".
        // 'slow' es la duración de la animación. También se puede usar 'fast' o un número en milisegundos (ej. 500).
        // La función anónima se ejecuta una vez que la animación de slideUp ha terminado.
        caja.slideUp('slow', function(){
            console.log("Cartel ocultado"); // Mensaje en consola cuando la caja está completamente oculta.
        });

        // Alternativas a slideUp():
        // 1. fadeOut(): Oculta un elemento haciendo que se desvanezca gradualmente.
        //    Ejemplo: caja.fadeOut('slow');
        // 2. hide(): Oculta un elemento instantáneamente o con una animación simple.
        //    Ejemplo: caja.hide('slow'); (con animación) o caja.hide(); (instantáneo)
        // 3. animate({height: 'hide'}): Una forma más personalizada de ocultar el elemento modificando su altura.
        //    Ejemplo: caja.animate({height: 'hide'}, 'slow');
        // 4. toggle('hide'): Si está visible, lo oculta. Si está oculto, no hace nada.
        //    Ejemplo: caja.toggle('hide', 'slow');
    });

    $("#mostrar").click(function(){ // Cuando se hace clic en el botón o elemento con el ID "mostrar":
        $(this).hide(); // Oculta el propio botón "mostrar" que fue clickeado.
        $("#ocultar").show(); // Muestra el botón o elemento con el ID "ocultar".

        // Efecto: slideDown()
        // Este método muestra un elemento oculto deslizando su altura hacia abajo, creando un efecto de "desplegado".
        // 'slow' es la duración de la animación.
        caja.slideDown('slow'); // slideDown, fadeIn, fadeOut, fadeTo
        
        // Alternativas a slideDown():
        // 1. fadeIn(): Muestra un elemento haciendo que aparezca gradualmente.
        //    Ejemplo: caja.fadeIn('slow');
        // 2. show(): Muestra un elemento instantáneamente o con una animación simple.
        //    Ejemplo: caja.show('slow'); (con animación) o caja.show(); (instantáneo)
        // 3. animate({height: 'show'}): Una forma más personalizada de mostrar el elemento modificando su altura.
        //    Ejemplo: caja.animate({height: 'show'}, 'slow');
        // 4. fadeTo(duration, opacity): Ajusta la opacidad de un elemento a un valor específico durante una duración.
        //    Puede usarse para revelar un elemento ajustando su opacidad de 0 a 1.
        //    Ejemplo: caja.fadeTo('slow', 1); (asumiendo que inicialmente tenía opacidad 0)
        // 5. toggle('show'): Si está oculto, lo muestra. Si está visible, no hace nada.
        //    Ejemplo: caja.toggle('show', 'slow');
    });

    $("#todoenuno").click(function(){ // Cuando se hace clic en el botón o elemento con el ID "todoenuno":

        // Efecto: slideToggle()
        // Este método alterna la visibilidad de un elemento con un efecto de deslizamiento.
        // Si el elemento está visible, lo oculta con slideUp. Si está oculto, lo muestra con slideDown.
        // 'slow' es la duración de la animación.
        caja.slideToggle('slow'); // Toggle, faceToggle

        // Alternativas a slideToggle():
        // 1. toggle(): Alterna la visibilidad de un elemento instantáneamente o con una animación simple.
        //    Ejemplo: caja.toggle('slow'); (con animación) o caja.toggle(); (instantáneo)
        // 2. fadeToggle(): Alterna la visibilidad de un elemento haciendo que se desvanezca o aparezca gradualmente.
        //    Ejemplo: caja.fadeToggle('slow');
        // 3. animate({height: 'toggle'}): Utiliza el método animate para alternar la altura del elemento,
        //    logrando un efecto similar a slideToggle.
        //    Ejemplo: caja.animate({height: 'toggle'}, 'slow');
    });

    $("#animar").click((function(){ // Cuando se hace clic en el botón o elemento con el ID "animar":

        // Efecto: animate()
        // Este es el método más potente de jQuery para crear animaciones personalizadas.
        // Permite animar una o varias propiedades CSS de un elemento.
        // Se pueden encadenar múltiples llamadas a .animate() para crear una secuencia de animaciones.
        caja.animate({ // Primera animación:
            marginLeft:'500px', // Mueve el margen izquierdo 500px.
            fontSize:'40px', // Aumenta el tamaño de la fuente a 40px.
            height: '110px' // Ajusta la altura a 110px.
        },'slow') // Duración 'slow'.
        .animate({ // Segunda animación (se ejecuta después de la primera):
            borderRadius:'900px', // Cambia el radio de borde para hacerlo circular.
            marginTop:'80px' // Mueve el margen superior 80px.
        },'slow') // Duración 'slow'.
        .animate({ // Tercera animación:
            borderRadius:'0px', // Restaura el radio de borde a 0px (cuadrado).
            marginLeft:'0px', // Restaura el margen izquierdo a 0px.
        }, 'slow') // Duración 'slow'.
        .animate({ // Cuarta animación:
            borderRadius:'100px', // Vuelve a hacer las esquinas redondeadas.
            marginTop:'0px' // Restaura el margen superior a 0px.
        },'slow') // Duración 'slow'.
        .animate({ // Quinta y última animación (parece un bucle al inicio):
            marginLeft:'500px', // Mueve el margen izquierdo 500px de nuevo.
            fontSize:'40px', // Aumenta el tamaño de la fuente a 40px de nuevo.
            height:'110px' // Ajusta la altura a 110px de nuevo.
        },'slow'); // Duración 'slow'.
    })); // Cierre de la función click.
}); // Fin de ready().