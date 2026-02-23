//interface le doy la firma a los metodos, es decir, 
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
//DECORADOR lo que hace es declarar una funcion dar una funcionalidad extra. Se tienen que poner antes de la clase y le da funcionalidad extra a la clase
function DecoradorClase(target) {
    target.prototype.saludar = function () {
        console.log('hola que tal');
    };
}
//colocamos export a la clase para que pueda ser importada la clase y ser utilizada en otro fichero de programacion, esto es en Angular. despues de nombrar clase implementamos la interface.
var Jugadores = function () {
    var _classDecorators = [DecoradorClase];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var Jugadores = _classThis = /** @class */ (function () {
        //Metods (funciones o acciones del objeto). Metodo nombredelmetodo(parametro1:tipadofuerte,)
        //CONSTRUCTOR(){};al crear objetos el constructor se ejecuta automaticamente. Se utiliza para asignarle valores a las propiedades. Asignamos los valores a las propiedades del objeto.
        function Jugadores_1(nombre, posicion, goles, asistencias, valor) {
            this.nombre = nombre;
            this.posicion = posicion;
            this.goles = goles;
            this.asistencias = asistencias;
            this.valor = valor;
        }
        Jugadores_1.prototype.setTitulo = function (color) {
        };
        Jugadores_1.prototype.getTitulo = function () {
        };
        //SET y GET para el acceso a propiedades
        //this hace referencia a la clase jugadores
        Jugadores_1.prototype.setNombre = function (nombre) {
            this.nombre = nombre;
        };
        //con el metodo Get retornamos la propiedad de nombre
        Jugadores_1.prototype.getNombre = function () {
            return this.nombre;
        };
        Jugadores_1.prototype.getClub = function (nombre, club) {
            console.log(nombre, club);
        };
        return Jugadores_1;
    }());
    __setFunctionName(_classThis, "Jugadores");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        Jugadores = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return Jugadores = _classThis;
}(); //fin de la clase
//HERENCIA . Clase hija. Esto indica que la clase Persona con extends hereda todas las propiedades , constructor de la clase jugadores
var Persona = /** @class */ (function (_super) {
    __extends(Persona, _super);
    //Imaginemos creamos un constructor en Persona. tenemos que crear una nueva palabra clave que es super y tenemos que poner los mismo parametros que en el padre.
    function Persona(nombre, posicion, goles, asistencias, valor, edad) {
        var _this = _super.call(this, nombre, posicion, goles, asistencias, valor) || this;
        _this.edad = edad;
        return _this;
    }
    Persona.prototype.setEdad = function (edad) {
        this.edad = edad;
    };
    Persona.prototype.getEdad = function () {
        return this.edad;
    };
    return Persona;
}(Jugadores)); //fin de clase persona
//nos pide para esta var los mismos parametros que jugadores
var Persona1 = new Persona('Ronaldinho', 'Mediocampo', 88, 80, 799, 45);
//Persona1.setEdad(45);
console.log(Persona1, Persona1.getNombre() + ' es un genio');
//para crear el objeto creamos otra variable. El constructor obliga a dar los parametros que pide el constructor
var jugador1 = new Jugadores('Leo Messi', 'Mediocampo', 100, 70, 1000);
jugador1.saludar();
/*jugador1.nombre = 'Leo Mesi';
jugador1.posicion ='Mediocampo';
jugador1.goles = 100;
jugador1.asistencias = 70;
jugador1.valor =100;*/
var jugador2 = new Jugadores('Ronaldo', 'Delantero', 150, 50, 2000);
/*jugador2.nombre = 'ROnaldo';
jugador2.posicion ='Delantero';
jugador2.goles = 150;
jugador2.asistencias = 90;
jugador2.valor =150;*/
jugador1.setNombre('Ronaldo Nazario'); //set es para cambiar el nombre al nuevo
console.log(jugador1, jugador1.getNombre()); //retornar en este caso el nombre del jugador 1 dentro de jugador 1
console.log(jugador2);
//jugador1.getClub(jugador1.nombre, 'Inter de Miami');
