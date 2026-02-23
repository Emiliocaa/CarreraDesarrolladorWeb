//interface le doy la firma a los metodos, es decir, 

interface Titulos{//indica que de forma obligatoria va a usar el set y el get.
    setTitulo(color);
    getTitulo();

}

//DECORADOR lo que hace es declarar una funcion dar una funcionalidad extra. Se tienen que poner antes de la clase y le da funcionalidad extra a la clase
function DecoradorClase(target:Function){
    target.prototype.saludar = function(){
        console.log('hola que tal');
    }
}


//colocamos export a la clase para que pueda ser importada la clase y ser utilizada en otro fichero de programacion, esto es en Angular. despues de nombrar clase implementamos la interface.
@DecoradorClase//con esto la funcion Decorador ya pertenece a la clase jugadores
/*export*/ class Jugadores implements Titulos{

    /*los atributos o metodos marcados com private son accesibles unicamente dentro de la clase que los degine. sto promueve el encapsulamiento y la seguridad al ocultar la implementacion interna de la clase

    protected en Typescript es un modificador de acceso que hace q las propiedades y metodos de una clase sean accesibles solo dentro de la clase misma y sus subclases */

    //Propiedades (caracteristicas del objeto). contiene elementos y sus caracteristicas
    public nombre :string ;
    public posicion:string;
    public goles:number;
    public asistencias:number;
    public valor:number;

    //Metods (funciones o acciones del objeto). Metodo nombredelmetodo(parametro1:tipadofuerte,)

    //CONSTRUCTOR(){};al crear objetos el constructor se ejecuta automaticamente. Se utiliza para asignarle valores a las propiedades. Asignamos los valores a las propiedades del objeto.

    constructor(nombre, posicion, goles, asistencias, valor){
        this.nombre = nombre;
        this.posicion = posicion;
        this.goles = goles;
        this.asistencias = asistencias;
        this.valor = valor; 
    }

    setTitulo(color:any){

    }

    getTitulo(){

    }


    //SET y GET para el acceso a propiedades
    //this hace referencia a la clase jugadores
    public setNombre(nombre:string){
        this.nombre = nombre;

    }

    //con el metodo Get retornamos la propiedad de nombre
    public getNombre(){
        return this.nombre;
    }


    public getClub(nombre:string,club:string){

        console.log(nombre,club);
    }
} //fin de la clase


//HERENCIA . Clase hija. Esto indica que la clase Persona con extends hereda todas las propiedades , constructor de la clase jugadores
class Persona extends Jugadores{

    public edad:number;

    //Imaginemos creamos un constructor en Persona. tenemos que crear una nueva palabra clave que es super y tenemos que poner los mismo parametros que en el padre.
    constructor(nombre, posicion, goles, asistencias, valor, edad){
        super(nombre, posicion, goles, asistencias, valor);

        this.edad = edad;
    }

    setEdad(edad:number){
        this.edad = edad;
    }

    getEdad():number{
        return this.edad;
    }
}//fin de clase persona

//nos pide para esta var los mismos parametros que jugadores
var Persona1 = new Persona('Ronaldinho','Mediocampo',88, 80, 799,45);
//Persona1.setEdad(45);
console.log(Persona1, Persona1.getNombre()+' es un genio');


//para crear el objeto creamos otra variable. El constructor obliga a dar los parametros que pide el constructor

var jugador1 = new Jugadores('Leo Messi', 'Mediocampo', 100, 70, 1000);

jugador1.saludar();

/*jugador1.nombre = 'Leo Mesi';
jugador1.posicion ='Mediocampo';
jugador1.goles = 100;
jugador1.asistencias = 70;
jugador1.valor =100;*/

var jugador2 =new Jugadores('Ronaldo', 'Delantero', 150, 50, 2000);

/*jugador2.nombre = 'ROnaldo';
jugador2.posicion ='Delantero';
jugador2.goles = 150;
jugador2.asistencias = 90;
jugador2.valor =150;*/

jugador1.setNombre('Ronaldo Nazario');//set es para cambiar el nombre al nuevo
console.log(jugador1, jugador1.getNombre());//retornar en este caso el nombre del jugador 1 dentro de jugador 1
console.log(jugador2);


//jugador1.getClub(jugador1.nombre, 'Inter de Miami');

