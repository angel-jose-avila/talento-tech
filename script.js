// cantidad de productos en el carrito, empieza en 0
let carrito = 0;

// esta funcion se ejecuta cuando hacen clic en "Agregar al carrito"
function agregarAlCarrito(nombre) {
    carrito = carrito + 1;

    // cambiamos los textos de la pagina
    document.getElementById("contador").textContent = carrito;
    document.getElementById("mensaje").textContent = "Agregaste: " + nombre;
}
