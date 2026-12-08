var carrito = [];
var total = 0;
function agregar(n, p) {
    carrito.push({ n: n, p: p });
    total += p;
    mostrar();
}
function mostrar() {
    var lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";
    for (var i = 0; i < carrito.length; i++) {
        lista.innerHTML += "<li>" + carrito[i].n + " - $" + carrito[i].p + " <button onclick='eliminarUno(" + i + ")'>Eliminar</button></li>";
    }
    document.getElementById("total").innerHTML = total;
}
function eliminarUno(i) {
    total -= carrito[i].p;
    carrito.splice(i, 1);
    mostrar();
}
function vaciarCarrito() {
    carrito = []; total = 0; mostrar();
}
function comprar() {
    if (carrito.length == 0) { alert("Carrito vacio"); return; }
    document.getElementById("formulario").style.display = "block";
    document.getElementById("total-form").innerHTML = total;
}
function cancelarPedido() {
    document.getElementById("formulario").style.display = "none";
}
function mostrarTarjeta(esTarjeta) {
    document.getElementById("datos-tarjeta").style.display = esTarjeta ? "block" : "none";
    document.getElementById("pago-efectivo").style.display = esTarjeta ? "none" : "block";
}
function confirmarPedido(e) {
    e.preventDefault();
    var nombre = document.getElementById("nombre").value;
    var monto = Number(document.getElementById("monto-pago").value);
    var pago = document.querySelector('input[name="pago"]:checked').value;
    if (pago == "Efectivo" && monto < total) { alert("No alcanza para pagar"); return; }
    var texto = "Cliente: " + nombre + "<br>";
    for (var i = 0; i < carrito.length; i++) texto += carrito[i].n + " - $" + carrito[i].p + "<br>";
    texto += "<b>Total: $" + total + "</b><br>Pago: " + pago + "<br>";
    if (pago == "Efectivo") texto += "Pago con: $" + monto + "<br><b>Su cambio es: $" + (monto - total) + "</b><br>";
    texto += "Gracias por su compra";
    document.getElementById("ticket-contenido").innerHTML = texto;
    document.getElementById("ticket").style.display = "block";
}
function cerrarTicket() {
    document.getElementById("ticket").style.display = "none";
    document.getElementById("formulario").style.display = "none";
    vaciarCarrito();
}