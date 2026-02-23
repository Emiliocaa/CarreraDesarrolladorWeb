'use strict'

/* permite acceder y modificar las propiedades de las ventanas del propio navegador*/

//me saca la anchura y altura de la consola de mi navegador
function getBom(){

    console.log(window.innerWidth);
    console.log(window.innerHeight);
    //tambien asi
    console.log(screen.width);
    console.log(screen.height);
    //me saca la url
    console.log(window.location.href);
};

getBom();

//Creamos funcion para redireccionar url
function redirect(url){
    window.location.href = url

};

//esto lleva ala consola a google
redirect('https://google.com');

//creamos funcion para abrir una nueva ventana, junto a la que ya esta por defecto.

function abrirVentana(url){

    window.open(url),'','width=400, height=300';
};

abrirVentana('https://google.com');
