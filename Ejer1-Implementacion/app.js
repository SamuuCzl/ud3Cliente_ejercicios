import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

// 1.1 Objetos literales

// Creamos la configuración
const configuracion = Object.freeze({
    iva: 0.21,
    moneda: "€"
});

// Creamos el emisor con propiedades abreviadas
const nombre = "Taller MotorPlus";
const cif = "B12345678";
const ciudad = "Jaén";

const emisor = { nombre, cif, ciudad };

// Creamos la factura
const factura = {
    numero: "F-2026-0001",
    fecha: "2026-12-03",
    cliente: {
        nombre: "Pedro Martínez",
        nif: "12345678Z",
        email: "pedro@example.com"
    },
    emisor,
    vehiculo: {
        matricula: "1234 ABC",
        modelo: "Seat León"
    },
    concepto: "Mano de obra",
    unidades: 2,
    precioUnitario: 40,
    importePiezas: 50,
    pagada: false
};

// Consultamos las propiedades
console.log(factura.numero);
console.log(factura["precioUnitario"]);
console.log(factura.cliente.email);

// Consultamos una propiedad mediante una variable
const campo = "unidades";

console.log(factura[campo]);
console.log(factura.campo);

// Cambiamos una propiedad
factura.unidades = 3;

// Añadimos una propiedad
factura.formaPago = "Tarjeta";

// Añadimos y eliminamos una propiedad
factura.notaInterna = "Revisar los frenos";
delete factura.notaInterna;

// Añadimos los kilómetros al vehículo
factura.vehiculo.kilometros = 125000;

// Comprobamos que la configuración no se puede modificar
// configuracion.iva = 0.10;


// 1.2 Referencias y copia

// Creamos una referencia a la factura original
const alias = factura;

console.log(alias === factura);

// Creamos una copia superficial
const copiaSuperficial = { ...factura };

console.log(copiaSuperficial.cliente === factura.cliente);

// Creamos una copia independiente
const duplicado = structuredClone(factura);

// Modificamos los datos del duplicado
duplicado.numero = "F-2026-0002";
duplicado.unidades = 5;
duplicado.cliente.email = "pedromartinez@example.com";

// Cambiamos los kilómetros del vehículo
duplicado.vehiculo.kilometros = 130000;

console.log(duplicado.cliente === factura.cliente);

// La copia con ... no era suficiente porque los objetos
// anidados seguían compartidos con la factura original.


// 1.3 Métodos y this

// Cambiamos el importe de las piezas del duplicado
duplicado.importePiezas = 80;

// Creamos los métodos para calcular los importes
const operaciones = {

    calcularBase() {
        return this.unidades * this.precioUnitario + this.importePiezas;
    },

    calcularIva() {
        return this.calcularBase() * configuracion.iva;
    },

    calcularTotal() {
        return this.calcularBase() + this.calcularIva();
    }
};

// Asignamos los métodos a la factura original
factura.calcularBase = operaciones.calcularBase;
factura.calcularIva = operaciones.calcularIva;
factura.calcularTotal = operaciones.calcularTotal;

// Asignamos los mismos métodos al duplicado
duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

// Creamos una función para mostrar las dos facturas
function pintarFacturas() {

    pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
        Fecha: factura.fecha,
        Cliente: factura.cliente.nombre,
        NIF: factura.cliente.nif,
        Email: factura.cliente.email,
        Taller: factura.emisor.nombre,
        Matrícula: factura.vehiculo.matricula,
        Modelo: factura.vehiculo.modelo,
        Kilómetros: factura.vehiculo.kilometros,
        Concepto: factura.concepto,
        Horas: factura.unidades,
        "Precio por hora": `${factura.precioUnitario} ${configuracion.moneda}`,
        "Importe piezas": `${factura.importePiezas} ${configuracion.moneda}`,
        Base: `${factura.calcularBase()} ${configuracion.moneda}`,
        IVA: `${factura.calcularIva()} ${configuracion.moneda}`,
        Total: `${factura.calcularTotal()} ${configuracion.moneda}`
    });

    pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
        Fecha: duplicado.fecha,
        Cliente: duplicado.cliente.nombre,
        NIF: duplicado.cliente.nif,
        Email: duplicado.cliente.email,
        Taller: duplicado.emisor.nombre,
        Matrícula: duplicado.vehiculo.matricula,
        Modelo: duplicado.vehiculo.modelo,
        Kilómetros: duplicado.vehiculo.kilometros,
        Concepto: duplicado.concepto,
        Horas: duplicado.unidades,
        "Precio por hora": `${duplicado.precioUnitario} ${configuracion.moneda}`,
        "Importe piezas": `${duplicado.importePiezas} ${configuracion.moneda}`,
        Base: `${duplicado.calcularBase()} ${configuracion.moneda}`,
        IVA: `${duplicado.calcularIva()} ${configuracion.moneda}`,
        Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`
    });
}

// Mostramos las facturas al cargar la página
pintarFacturas();

// Cogemos el botón de recalcular
const boton = document.querySelector("#recalcular");

// Esta forma es incorrecta porque this sería el botón
// en lugar de la factura.

// boton.addEventListener("click", factura.calcularTotal);

// Sumamos una hora y volvemos a mostrar las facturas
boton.addEventListener("click", () => {

    factura.unidades++;

    pintarFacturas();

    mostrarEstado(`Total: ${factura.calcularTotal()} ${configuracion.moneda}`);
});