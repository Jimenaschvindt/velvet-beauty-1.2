console.log("Bienvenida a Velvet Beauty");
alert(
    "🎄 VELVET BEAUTY 🎄\n\n" +
    "¡Llegaron las fiestas!\n\n" +
    "10% OFF en compras desde $200.000\n" +
    "15% OFF en compras desde $300.000\n\n" +
    "¡Aprovechá nuestra promoción especial!"
);

let totalCompra = 0;
let seguirComprando = "si";

const precioLabial = 95500;
const precioRubor = 105500;
const precioMascara = 145000;

while (seguirComprando === "si") {

    let opcion = prompt(
        "¡Bienvenida a Velvet Beauty!\n\n" +
        "Elegí tu producto:\n" +
        "1 - Labial: $" + precioLabial + "\n" +
        "2 - Rubor: $" + precioRubor + "\n" +
        "3 - Máscara de pestañas: $" + precioMascara + "\n\n" +
        "Ingresá el número del producto:"
    );

    if (opcion === null) {
        break;
    }

    let precio = 0;
    let producto = "";

    if (opcion === "1") {
        producto = "Labial";
        precio = precioLabial;

    } else if (opcion === "2") {
        producto = "Rubor";
        precio = precioRubor;

    } else if (opcion === "3") {
        producto = "Máscara de pestañas";
        precio = precioMascara;

    } else {
        alert("La opción ingresada no es válida.");
        continue;
    }

    let cantidad = parseInt(
        prompt("¿Cuántas unidades de " + producto + " querés comprar?")
    );

    if (!isNaN(cantidad) && cantidad > 0) {

        let subtotal = precio * cantidad;

        totalCompra = totalCompra + subtotal;

        console.log("Producto: " + producto);
        console.log("Cantidad: " + cantidad);
        console.log("Subtotal: $" + subtotal);

        alert("Agregaste " + cantidad + " unidad/es de " + producto);

    } else {
        alert("La cantidad ingresada no es válida.");
    }

    seguirComprando = prompt(
        "¿Querés seguir comprando?\nEscribí SI para continuar o NO para finalizar."
    );

    if (seguirComprando !== null) {
        seguirComprando = seguirComprando.toLowerCase();
    } else {
        seguirComprando = "no";
    }
}

let descuento = 0;

if (totalCompra >= 300000) {

    descuento = totalCompra * 0.15;

} else if (totalCompra >= 200000) {

    descuento = totalCompra * 0.10;

} else {

    descuento = 0;

}

let totalFinal = totalCompra - descuento;

console.log("===== VELVET BEAUTY =====");
console.log("Total de la compra: $" + totalCompra);
console.log("Descuento aplicado: $" + descuento);
console.log("Total final: $" + totalFinal);

alert(
    "¡Gracias por comprar en Velvet Beauty! 💗\n\n" +
    "Total de compra: $" + totalCompra + "\n" +
    "Descuento: $" + descuento + "\n" +
    "TOTAL A PAGAR: $" + totalFinal
);