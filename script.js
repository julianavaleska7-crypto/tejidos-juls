let cantidad = 0;

function agregarCarrito(producto){
  cantidad++;
  document.getElementById("contador").textContent = cantidad;
  alert(producto + " fue agregado a tu carrito 🩷");
}

function contactarWhatsApp(){
  alert("Aquí después pondremos tu número de WhatsApp 🩷");
}
