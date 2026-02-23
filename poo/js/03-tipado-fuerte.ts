let cadena2:string | number='hola puedo ser string o number';

console.log(cadena2);

type alfanumerico = string | number;//creo un tipo de dato q quiera en este caso 

//string
let cadena: alfanumerico = "emilio.online";

cadena = 44;

//number
let numero:number = 12;

//boleano

let verdadero_falso:boolean;

//Any

let cualquiera: any ="hola";
cualquiera = 77;

console.log(cualquiera);

//Arrays

var lenguajes:Array<string> = ["php","js", "css" ];

let years:any[] = ["doce", 13, 14];

//Let vs var
var numero1 = 10;
var numero2 = 12;

if(numero1 == 10){
    let numero1 = 44;
    let numero2 = 55;

    console.log(numero1, numero2);
}

console.log(numero1, numero2);


