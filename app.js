

const btnAgregar = document.querySelectorAll(".btn-agregar");
const lista = document.getElementById("lista-carrito");
const contadorCantidad = document.getElementById("cantidad");  
const totalProductos = document.getElementById("total");
const btnVaciar = document.getElementById("btn-vaciar");

let agregraProductos = 0;
let total = 0;

btnAgregar.forEach(boton => {
    boton.addEventListener('click', function() {
        const nombre = boton.dataset.nombre;
        const precio = boton.dataset.precio;

        agregraAlCarrito(nombre, precio);

        total += Number(precio);
        agregraProductos++;

        updateBadge();
        updateTotal();
    });
});

function agregraAlCarrito(nombre, precio) {
    const li = document.createElement("li");
    const btnEliminar = document.createElement("button");

    btnEliminar.classList.add("btn-eliminar");

    li.textContent = nombre + " - " + precio;
    btnEliminar.textContent = "x";
    li.appendChild(btnEliminar);

    const boton = li.querySelector(".btn-eliminar");

    lista.appendChild(li);

    boton.addEventListener("click", function() {
        eliminarItem(li, precio);
    });
} 

function eliminarItem(li, precio) {
    li.remove();
    agregraProductos--;
    total = total - Number(precio);
    updateBadge();
    updateTotal();
}

function updateBadge () {
    contadorCantidad.textContent = agregraProductos;
}
         

function updateTotal() {
    totalProductos.textContent =
        "$" + total.toLocaleString('es-CR', { minimumFractionDigits: 2 });
}
