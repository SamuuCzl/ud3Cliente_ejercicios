// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (Taller Mecánico)
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");


//Ejercicio 1.1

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
        nombre: "Samuel Martínez",
        nif: "12345678Z",
        email: "samuel@example.com"
    },
    emisor,
    vehiculo: {
        matricula: "1075-JXC",
        modelo: "Seat León"
    },
    concepto: "Mano de obra",
    unidades: 2,
    precioUnitario: 40,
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

// Calculamos el importe
const importe = factura.unidades * factura.precioUnitario;

// Mostramos la ficha de la factura
pintarFicha("#ficha-principal", `Factura ${factura.numero}`, {
    Fecha: factura.fecha,
    Cliente: factura.cliente.nombre,
    NIF: factura.cliente.nif,
    Taller: factura.emisor.nombre,
    Matrícula: factura.vehiculo.matricula,
    Modelo: factura.vehiculo.modelo,
    Kilómetros: factura.vehiculo.kilometros,
    Concepto: factura.concepto,
    Horas: factura.unidades,
    "Precio por hora": `${factura.precioUnitario} ${configuracion.moneda}`,
    Importe: `${importe} ${configuracion.moneda}`
});

// Ejercicio 1.2

// Creamos una referencia a la factura original
const alias = factura;

console.log(alias === factura);

// Creamos una copia superficial de la factura
const copiaSuperficial = { ...factura };

console.log(copiaSuperficial.cliente === factura.cliente);

// Creamos una copia independiente de la factura
const duplicado = structuredClone(factura);

// Modificamos los datos del duplicado
duplicado.numero = "F-2026-0002";
duplicado.unidades = 5;
duplicado.cliente.email = "samumartinez@example.com";

// Cambiamos los kilómetros del vehículo en la segunda visita
duplicado.vehiculo.kilometros = 130000;

// Comprobamos que los clientes ya no comparten el mismo objeto
console.log(duplicado.cliente === factura.cliente);

// La copia con ... no era suficiente porque los objetos
// anidados seguían compartidos con la factura original.

// Calculamos el importe del duplicado
const importeDuplicado = duplicado.unidades * duplicado.precioUnitario;

// Mostramos la ficha del duplicado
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
    Importe: `${importeDuplicado} ${configuracion.moneda}`
});