'use strict'

/*DOM es una interfaz de programacion para los documentos html , sml y svg . Proporciona una representacion estructurada del documento, permitiendo a los  programas modificar la estructura, estilo y contenido del documento. Cuando una página web se carga en un navegador, el navegador construye una estructura de árbol de objetos que representa la página web. Este árbol se conoce como el DOM*/

/*getElementById me busca el  id en html llamado micaja y lo guarda en la variable */

var caja = document.getElementById('micaja');
console.log(caja);
caja.style.background= 'blue';

/*otra manera de elegir el id o tambien puede ser una clase o etiqueta etc,... */

var caja = document.querySelector("#micaja");
function cambiacolor(color){

    caja.style.background = color;
};

cambiacolor('red');

/*Cambiamos  el color de h1 , por defecto afecta al primer h1 que encuentra */

var etiqueta = document.querySelector("h1");
etiqueta.style.background='green';

/*innerHTML para recoger el contenido actual de un contenedor o insectar nuevo contenido en ese contenedor */

var caja = document.getElementById("#micaja").innerHTML;
console.log(caja);

/*para cambiar el  contenido de un elemento tambien utilizamos innerHTMl */

var caja = document.getElementById("#micaja");
caja.innerHTML = 'el texto fue cambiado por js';
console.log(caja);

/*podemos cambiar todos los estilos que consideremos */

caja.style.padding = "20px";
caja.style.color ="white";
caja.style.background= 'green';
caja.className = 'hola';
console.log(caja);

/*para conseguir cambiar todos los elementos que tienen la misma etiqueta */
/*getElementsByTagName ingresa convirtiendo un array a todos los elementos indicados de dicho */

var todoslosdiv = document.getElementsByTagName('div');
console.log(todoslosdiv);//los muestro como un array

var contenido = todoslosdiv[2].textContent;//solo extrae el contenido del div de la posición 2 del array.
console.log(contenido);

/*procedemos a modificar el contenido de contenido */

contenido.innerHTML="hola soy Adrian";
console.log(contenido);

//CREAR ELEMENTOS ETIQUETAS, ETC,...

var seccion = document.querySelector("#miseccion");
var h1 = document.getElementById('mih1');
var hr = document.createElement("hr");
//append añade al dom despues de los elementos existentes en esa sección elegia.
seccion.append('estoy agregando al dom');
seccion.append(hr);

//prepend añade antes de los elementos de la seccion elegida
seccion.prepend('estoy agregando al domo antes del elemento que ya esta');

///insertar un elemento nuevo creado antes de un elemento concreto del html

var p = document.createElement("p");
p.append('estoy agregandome antes del elemento especificado');
seccion.insertBefore(p,h1);

//elijo el id
var seccion = document.querySelector("#miseccion");
//con createElement creo un hr
var hr = document.createElement("hr");
var h1 = document.getElementById('mih1');

//con este for voy iterando los div, valor seria el indice(la posicion)
for (let valor in todoslosdiv){

    if(typeof todoslosdiv[valor].textContent == 'string'){
        //document.createElement creo el elemento
        var parrafo = document.createElement("p");
        var texto = document.createTexNode(todoslosdiv[valor].textContent);
        //con append le añado el texto al parrafo
        parrafo.append(texto);

        seccion.append(parrafo);

    }
};
seccion.append(hr);

//con querySelector solo seleccionamos un elemento.
//para seleccionar mas elementos de su clase tenemos q usar
//getElementsByClassName es recomendable para seleccionar muchas clases.

var divrojos = document.getElementsByClassName('rojo');
var divamarillos = document.getElementsByClassName('amarillo');

//podemos aplicar estilos a divrojos
divrojos[0].style.background='red';
divamarillos[0].style.background ='yellow';

//vamos con otro ejemplo usando for in
for (var indice in divrojos){

    if (divrojos[indice].className == 'rojo'){
        divrojos[indice].style.background = 'blue';
    }

};

//otro ejemplo, podemos seleccionar elementos de distintas etiquetas
var elems_varios = document.querySelectorAll("h1,#mih1,.amarillo, h3");
var seccion = document.querySelector("#miseccion");
elems_varios.forEach((element)=>{
    var parrafo = document.createElement("p");
    var texto = document.createTextNode(element.innerHTML);
    parrago.append(texto);
    seccion.append(parrafo);

});




