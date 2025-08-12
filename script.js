const productos = [
  { nombre: "Pollo Entero s/menudencia", precio: 25, stock: true },
  { nombre: "Pechuga deshuesada", precio: 50, stock: true },
  { nombre: "Pierna c/encuentro", precio: 31, stock: true },
  { nombre: "Alas", precio: 25, stock: true },
  { nombre: "Corazón", precio: 16, stock: true },
  { nombre: "Hígado", precio: 16, stock: true },
  { nombre: "Molleja", precio: 16, stock: true }
];

const productosDiv = document.getElementById("productos");
const seleccionDiv = document.getElementById("seleccionProductos");

productos.forEach((producto, index) => {
  const div = document.createElement("div");
  div.className = "producto";
  div.innerHTML = `
    <strong>${producto.nombre}</strong><br>
    Precio: S/. ${producto.precio} x kg<br>
    ${producto.stock ? "Disponible" : "<span class='agotado'>Agotado</span>"}
  `;
  productosDiv.appendChild(div);

  if (producto.stock) {
    const input = document.createElement("input");
    input.type = "number";
    input.name = producto.nombre;
    input.placeholder = \`Cantidad de \${producto.nombre} (kg)\`;
    input.min = 0;
    seleccionDiv.appendChild(input);
  }
});

document.getElementById("pedidoForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  let mensaje = \`Hola, quiero hacer un pedido:\n\`;
  productos.forEach(p => {
    const cantidad = formData.get(p.nombre);
    if (cantidad && cantidad > 0) {
      mensaje += \`- \${p.nombre}: \${cantidad} kg\n\`;
    }
  });
  mensaje += \`\nNombre: \${formData.get("nombre")}\nTeléfono: \${formData.get("telefono")}\`;
  const whatsappURL = \`https://wa.me/?text=\${encodeURIComponent(mensaje)}\`;
  window.open(whatsappURL, "_blank");
});
