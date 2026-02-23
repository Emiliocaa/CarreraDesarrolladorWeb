'use strict'

window.addEventListener('load', ()=>{
    //el navegador reconoce que existe Storage y es distinto d undefined
    if (typeof(Storage) !=='undefined'){

        console.log('localStorage disponible');

    }else{

        console.log('incompatible');

    }

    //localStorage se usa para guardar datos
    //se puede ver en inspeccionar elemento APPLICATION/STORAGE AHI se ve la KEY y el valor
    //en este caso KEY es titulo y VALUE es descripcion 
    localStorage.setItem('titulo','Curso de JS');//srtItem invoca de parametros una key y un valor

    console.log(localStorage.getItem('titulo'));
    document.querySelector('#peliculas').innerHTML = localStorage.getItem('titulo');

    //Creamos ahora un Json . para guardar datos debo convertirlo a string
    var usuario = {
        nombre:'Adrian',
        apodo:'el programer',
        web:'easysystemcloud.com'
    };
    //JSON.stringify(usuario) lo convierte en formato string
    localStorage.setItem('usuario', JSON.stringify(usuario));

    var userjs = JSON.parse(localStorage.getItem('usuario'));

    console.log(userjs);

    document.querySelector('#peliculas').append(' '+userjs.web+' - '+userjs.nombre);
    document.querySelector('#datos').append(' '+userjs.web+' - '+userjs.nombre);

    localStorage.removeItem('usuario');//eliminamos de localstorage el objeto usuario.
    localStorage.clear(); //elimina toda la informaion en el localstorage.

});