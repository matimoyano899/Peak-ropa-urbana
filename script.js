const productos = [
  {
    id: 1,
    nombre: "Remera Stay Wild",
    categoria: "remeras",
    precio: 24999,
    imagen: "assets/remera-stay-wild.png",
    descripcion: "Remera oversize azul con gráfico frontal."
  },
  {
    id: 2,
    nombre: "Jean Baggy Stars",
    categoria: "pantalones",
    precio: 44999,
    imagen: "assets/jean-stars.png",
    descripcion: "Jean baggy con estrellas blancas."
  },
  {
    id: 3,
    nombre: "Remera Rap Oversize",
    categoria: "remeras",
    precio: 27999,
    imagen: "assets/remera-rap.png",
    descripcion: "Remera blanca con estampa grande."
  },
  {
    id: 4,
    nombre: "Remera Rules The World",
    categoria: "remeras",
    precio: 24999,
    imagen: "assets/remera-rules-world.png",
    descripcion: "Remera blanca con diseño urbano."
  },
  {
    id: 5,
    nombre: "Remera Motorsport",
    categoria: "remeras",
    precio: 32999,
    imagen: "assets/remera-motorsport.png",
    descripcion: "Remera estilo racing full print."
  },
  {
    id: 6,
    nombre: "Pantalón Líneas Black",
    categoria: "pantalones",
    precio: 39999,
    imagen: "assets/pantalon-lineas.png",
    descripcion: "Pantalón negro ancho con líneas blancas."
  },
  {
    id: 7,
    nombre: "Pantalón Camo Gris",
    categoria: "pantalones",
    precio: 42999,
    imagen: "assets/pantalon-camuflado-gris.png",
    descripcion: "Pantalón camuflado gris corte baggy."
  },
  {
    id: 8,
    nombre: "Pantalón Camo Marrón",
    categoria: "pantalones",
    precio: 42999,
    imagen: "assets/pantalon-camuflado-marron.png",
    descripcion: "Pantalón camuflado marrón corte urbano."
  },
  {
    id: 9,
    nombre: "Remera Grillz",
    categoria: "remeras",
    precio: 24999,
    imagen: "assets/remera-grillz.png",
    descripcion: "Remera blanca con gráfico en blanco y negro."
  },
  {
    id: 10,
    nombre: "Cargo Blanco Gris",
    categoria: "pantalones",
    precio: 45999,
    imagen: "assets/cargo-blanco-gris.png",
    descripcion: "Cargo blanco/gris con bolsillos laterales."
  },
  {
    id: 11,
    nombre: "Campera Star Black",
    categoria: "camperas",
    precio: 54999,
    imagen: "assets/campera-star.png",
    descripcion: "Campera negra con cierre y logo star."
  },
  {
    id: 12,
    nombre: "Chomba California",
    categoria: "chombas",
    precio: 34999,
    imagen: "assets/chomba-california.png",
    descripcion: "Chomba oversize negra y gris."
  },
  {
    id: 13,
    nombre: "Chomba La Belle Vie",
    categoria: "chombas",
    precio: 36999,
    imagen: "assets/chomba-la-belle-vie.png",
    descripcion: "Chomba negra deportiva con detalles blancos."
  },
  {
    id: 14,
    nombre: "Remera Italia Blanca",
    categoria: "remeras",
    precio: 26999,
    imagen: "assets/remera-italia-blanca.png",
    descripcion: "Remera blanca Italia estilo deportivo."
  },
  {
    id: 15,
    nombre: "Remera Italia Roja",
    categoria: "remeras",
    precio: 26999,
    imagen: "assets/remera-italia-roja.png",
    descripcion: "Remera roja Italia estilo deportivo."
  },
  {
    id: 16,
    nombre: "Remera 98 Black",
    categoria: "remeras",
    precio: 25999,
    imagen: "assets/remera-98.png",
    descripcion: "Remera negra con detalles laterales."
  },
  {
    id: 17,
    nombre: "Chomba AthPrep",
    categoria: "chombas",
    precio: 38999,
    imagen: "assets/chomba-athprep.png",
    descripcion: "Chomba blanca estilo fútbol urbano."
  }
];

const grillaProductos = document.getElementById("grillaProductos");
const botonesFiltro = document.querySelectorAll(".boton-filtro");
const panelCarrito = document.getElementById("panelCarrito");
const fondoOscuro = document.getElementById("fondoOscuro");
const botonAbrirCarrito = document.getElementById("botonAbrirCarrito");
const botonCerrarCarrito = document.getElementById("botonCerrarCarrito");
const productosCarrito = document.getElementById("productosCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const cantidadCarrito = document.getElementById("cantidadCarrito");
const botonVaciarCarrito = document.getElementById("botonVaciarCarrito");
const botonFinalizarCompra = document.getElementById("botonFinalizarCompra");
const botonMenu = document.getElementById("botonMenu");
const enlacesNavegacion = document.getElementById("enlacesNavegacion");

const numeroWhatsAppPeak = "5492284476918";

let carrito = JSON.parse(localStorage.getItem("carritoPeak")) || [];

function formatearPrecio(numero) {
  return "$" + numero.toLocaleString("es-AR");
}

function mostrarProductos(categoriaSeleccionada = "todos") {
  grillaProductos.innerHTML = "";

  let productosParaMostrar = productos;

  if (categoriaSeleccionada !== "todos") {
    productosParaMostrar = productos.filter(function (producto) {
      return producto.categoria === categoriaSeleccionada;
    });
  }

  productosParaMostrar.forEach(function (producto) {
    grillaProductos.innerHTML += `
      <article class="tarjeta-producto">
        <div class="imagen-producto">
          <img src="${producto.imagen}" alt="${producto.nombre}">
        </div>

        <div class="informacion-producto">
          <h3>${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
          <div class="precio-producto">${formatearPrecio(producto.precio)}</div>

          <div class="parte-inferior-producto">
            <select id="talle-${producto.id}">
              <option value="S">Talle S</option>
              <option value="M">Talle M</option>
              <option value="L">Talle L</option>
              <option value="XL">Talle XL</option>
            </select>

            <button class="boton-agregar" onclick="agregarAlCarrito(${producto.id})">
              Agregar
            </button>
          </div>
        </div>
      </article>
    `;
  });
}

function agregarAlCarrito(idProducto) {
  const productoElegido = productos.find(function (producto) {
    return producto.id === idProducto;
  });

  const talleElegido = document.getElementById(`talle-${idProducto}`).value;

  const productoYaAgregado = carrito.find(function (productoDelCarrito) {
    return productoDelCarrito.id === idProducto && productoDelCarrito.talle === talleElegido;
  });

  if (productoYaAgregado) {
    productoYaAgregado.cantidad = productoYaAgregado.cantidad + 1;
  } else {
    carrito.push({
      id: productoElegido.id,
      nombre: productoElegido.nombre,
      categoria: productoElegido.categoria,
      precio: productoElegido.precio,
      imagen: productoElegido.imagen,
      descripcion: productoElegido.descripcion,
      talle: talleElegido,
      cantidad: 1
    });
  }

  guardarCarrito();
  abrirCarrito();
}


function guardarCarrito() {
  localStorage.setItem("carritoPeak", JSON.stringify(carrito));
  mostrarCarrito();
}

function abrirCarrito() {
  panelCarrito.classList.add("activo");
  fondoOscuro.classList.add("activo");
}

function cerrarCarrito() {
  panelCarrito.classList.remove("activo");
  fondoOscuro.classList.remove("activo");
}

function mostrarCarrito() {
  productosCarrito.innerHTML = "";

  if (carrito.length === 0) {
    productosCarrito.innerHTML = "<p>Tu carrito está vacío.</p>";
  }

  carrito.forEach(function (productoDelCarrito, posicion) {
    productosCarrito.innerHTML += `
      <div class="producto-carrito">
        <img src="${productoDelCarrito.imagen}" alt="${productoDelCarrito.nombre}">

        <div>
          <h4>${productoDelCarrito.nombre}</h4>
          <small>Talle ${productoDelCarrito.talle} · ${formatearPrecio(productoDelCarrito.precio)}</small>

          <div class="cantidad-producto">
            <button onclick="cambiarCantidad(${posicion}, -1)">-</button>
            <span>${productoDelCarrito.cantidad}</span>
            <button onclick="cambiarCantidad(${posicion}, 1)">+</button>
          </div>
        </div>

        <button class="boton-eliminar" onclick="eliminarProducto(${posicion})">✕</button>
      </div>
    `;
  });

  const precioTotal = carrito.reduce(function (acumulador, productoDelCarrito) {
    return acumulador + productoDelCarrito.precio * productoDelCarrito.cantidad;
  }, 0);

  const cantidadTotal = carrito.reduce(function (acumulador, productoDelCarrito) {
    return acumulador + productoDelCarrito.cantidad;
  }, 0);

  totalCarrito.textContent = formatearPrecio(precioTotal);
  cantidadCarrito.textContent = cantidadTotal;
}

function cambiarCantidad(posicion, cantidadParaCambiar) {
  carrito[posicion].cantidad = carrito[posicion].cantidad + cantidadParaCambiar;

  if (carrito[posicion].cantidad <= 0) {
    carrito.splice(posicion, 1);
  }

  guardarCarrito();
}

function eliminarProducto(posicion) {
  carrito.splice(posicion, 1);
  guardarCarrito();
}

botonesFiltro.forEach(function (botonFiltro) {
  botonFiltro.addEventListener("click", function () {
    botonesFiltro.forEach(function (boton) {
      boton.classList.remove("activo");
    });

    botonFiltro.classList.add("activo");
    mostrarProductos(botonFiltro.dataset.categoria);
  });
});

botonAbrirCarrito.addEventListener("click", abrirCarrito);
botonCerrarCarrito.addEventListener("click", cerrarCarrito);
fondoOscuro.addEventListener("click", cerrarCarrito);

botonVaciarCarrito.addEventListener("click", function () {
  carrito = [];
  guardarCarrito();
});

botonMenu.addEventListener("click", function () {
  enlacesNavegacion.classList.toggle("activo");
});

botonFinalizarCompra.addEventListener("click", function () {
  if (carrito.length === 0) {
    alert("Agregá algún producto al carrito.");
    return;
  }

  const lineasDelPedido = carrito.map(function (productoDelCarrito) {
    const subtotalProducto = productoDelCarrito.precio * productoDelCarrito.cantidad;

    return `- ${productoDelCarrito.nombre} | Talle ${productoDelCarrito.talle} | Cantidad ${productoDelCarrito.cantidad} | ${formatearPrecio(subtotalProducto)}`;
  }).join("\n");

  const precioTotal = carrito.reduce(function (acumulador, productoDelCarrito) {
    return acumulador + productoDelCarrito.precio * productoDelCarrito.cantidad;
  }, 0);

  const mensaje = `Hola PEAK 👋, quiero hacer este pedido:\n${lineasDelPedido}\n\nTotal: ${formatearPrecio(precioTotal)}\n\nMi nombre es: `;
  const mensajePreparado = encodeURIComponent(mensaje);

  window.open(`https://wa.me/${numeroWhatsAppPeak}?text=${mensajePreparado}`, "_blank");
});

mostrarProductos();
mostrarCarrito();
