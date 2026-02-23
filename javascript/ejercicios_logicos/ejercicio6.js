//hacer esto
//   *****
//   *   *
//   *   *
//   *   *
//   *****

function lado(numero){

    let lado ='';

    for(let i=0; i<numero;i++){
        lado +='*';

    }
    return lado;//devuelve *****
}

//console.log(lado(5));

function cuadrado(numero){

    let dibujo = lado(numero)+ "\n";//genero ***** y un salto de linea
    let contenido="";

    for (let i=0; i<(numero-2);i++){ //damos 3 vueltas

        contenido='*';

        for (let j=0; j< (numero-2);j++){ //damos 3 vueltas
            contenido +=' ' //le agrega a contenido 3 espacios
        }

        contenido +='*';
        dibujo +=contenido +"\n";//a dibujo q tenia ***** le agrego *   * 3 veces
    }

    dibujo +=lado(numero); //le sumo si pisar lo que tenia *****
    return dibujo;
}

console.log(cuadrado(5));