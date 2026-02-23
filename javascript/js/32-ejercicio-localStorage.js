'use strict'

window.addEventListener('load',()=>{

    //seleccionamos el id del formulario
    var formulario = document.querySelector('#formpeliculas');

    //capturamos el evento submit del formulario
    formulario.addEventListener('submit',function(){

    //selecciono el id del input y tal value lo guardo en la variable
    var titulo = document.querySelector('#addpelicula').value;

    //si titulo tiene algo entro al if
    if(titulo.length>=1){

        //en este caso KEY es titulo y value es titulo
        localStorage.setItem(titulo,titulo);
    }
    });

    //seleccionamos el id de la ul
    var ul = document.querySelector('#peliculas-list');

    //recorremos el localStorage
    for(var i in localStorage){

        //si tal posición es un string entro al if
        if(typeof localStorage[i] == string){
            //creamos el elemento li
            var li = document.createElement('li');
            //colocamos el localStorage[i] en el li
            li.append(localStorage[i]);

            ul.append(li);
        }
    }

    //formulario de borrado
    //seleccionamos el id del formulario de borrado
    var formulariob = document.querySelector('#formBorrarPeliculas');

    formulariob.addEventListener('submit', function(){
        //selecciono el id del inpyt y tal value y lo guardo en la variable
        var titulo = document.querySelector('#borrarPelicula').value;

        //si titulo tiene algo entro al if
        if(titulo.length>=1){

            localStorage.removeItem(titulo);
        }
    });
});//fin de load