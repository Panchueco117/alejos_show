// File: script.js

// -------------------- PAQUETES OFICIALES --------------------
const paquetes = [
  {
    nombre: "Show Esencial",
    desc: "Luces, cámara de humo, música personalizada, cabina de sonido básica, dinamicas para el grupo y accesorios para hora loca.",
    precio: "$400.000 · 4 horas",
    img: "img/Imagen1.png"
  },
  {
    nombre: "Show Dinámico",
    desc: "Luces, cámara de humo, música personalizada, 2 cabinas de sonido, dinamicas para el grupo, accesorios para hora loca y atencion con personal flotante.",
    precio: "$500.000 · Todo el evento",
    img: "img/Imagen2.png"
  },
  {
    nombre: "Show Karaoke 1 Hora",
    desc: "Luces, cámara de humo, música personalizada, 4 cabinas de sonido, dinamicas para el grupo, accesorios para hora loca, atencion con personal flotante y escenario para karaoke por 1 hora.",
    precio: "$700.000 · Todo el evento",
    img: "img/Imagen3.png"
  },
  {
    nombre: "Show Karaoke Premium (2 horas)",
    desc: "Luces, cámara de humo, música personalizada, 4 cabinas de sonido, dinamicas para el grupo, accesorios para hora loca, atencion con personal flotante y escenario personalizado para karaoke por 2 horas.",
    precio: "$800.000 · Todo el evento",
    img: "img/Imagen4.png"
  },
  {
    nombre: "Show Karaoke Full (3 horas)",
    desc: "Luces, cámara de humo, música personalizada, 4 cabinas de sonido, dinamicas para el grupo, accesorios para hora loca, atencion con personal flotante y escenario personalizado para karaoke por 3 horas.",
    precio: "$900.000 · Todo el evento",
    img: "img/Imagen5.png"
  },
  {
    nombre: "Show Full Fiesta",
    desc: "Luces, cámara de humo, música personalizada, 4 cabinas de sonido, dinamicas para el grupo, accesorios para hora loca, atencion con personal flotante y escenario personalizado para karaoke por 3 horas.",
    precio: "$1.000.000 · Todo el evento",
    img: "img/Imagen6.png"
  },
  {
    nombre: "Show Estelar (con Cantantes en Vivo)",
    desc: "Luces, cámara de humo, música personalizada, 4 cabinas de sonido, dinamicas para el grupo, accesorios para hora loca, atencion con personal flotante, escenario personalizado para karaoke por 3 horas y show de cantantes en vivo (de 6 a 8 interpretaciones con pistas).",
    precio: "$1.200.000 · Todo el evento",
    img: "img/Imagen7.png"
  },
  {
    nombre: "Show Mega Estelar (Música en Vivo + Karaoke)",
    desc: "Luces, cámara de humo, música personalizada, 4 cabinas de sonido, dinamicas para el grupo, accesorios para hora loca, atencion con personal flotante, escenario personalizado para karaoke por 3 horas, show de cantantes en vivo (de 6 a 8 interpretaciones con pistas) y show de acompañamiento musical con instrumentos en vivo por 1 hora.",
    precio: "$1.700.000 · Todo el evento",
    img: "img/Imagen8.png"
  }
];

// -------------------- ELEMENTOS --------------------
const contenedor = document.getElementById("servicios");
const buscador = document.getElementById("search");
const zonaOvalo = document.getElementById("zona-ovalo");
const pantallaInicial = document.getElementById("pantalla-inicial");
const catalogoContenido = document.getElementById("catalogo-contenido");

// Modal
const modal = document.getElementById("modal");
const modalNombre = document.getElementById("modal-nombre");
const modalDesc = document.getElementById("modal-desc");
const modalPrecio = document.getElementById("modal-precio");
const cerrarModal = document.getElementById("cerrar-modal");

// -------------------- TRANSICIÓN PORTADA → CATÁLOGO --------------------
zonaOvalo.addEventListener("click", e => {
  e.preventDefault();
  pantallaInicial.style.transition = "opacity 1s ease";
  pantallaInicial.style.opacity = "0";
  setTimeout(() => {
    pantallaInicial.style.display = "none";
    catalogoContenido.style.display = "block";
    catalogoContenido.style.opacity = "0";
    setTimeout(() => {
      catalogoContenido.style.transition = "opacity 1s ease";
      catalogoContenido.style.opacity = "1";
    }, 50);
  }, 800);
});

// -------------------- MOSTRAR SOLO NOMBRE + BOTÓN --------------------
function mostrarServicios(lista) {
  contenedor.innerHTML = "";
  lista.forEach((p, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nombre}">
      <div class="card-content">
        <h3>${p.nombre}</h3>
        <button data-index="${index}" class="btn-ver">Ver más</button>
      </div>
    `;
    contenedor.appendChild(card);
  });

  // Activar evento de botones
  document.querySelectorAll(".btn-ver").forEach(btn => {
    btn.addEventListener("click", e => {
      const idx = e.target.dataset.index;
      mostrarModal(idx);
    });
  });
}

// Elementos del formulario
const btnCorreo = document.getElementById("btn-correo");
const modalInfo = document.getElementById("modal-info");
const formCorreo = document.getElementById("form-correo");
const btnEnviarCorreo = document.getElementById("enviar-correo");
const btnCancelarCorreo = document.getElementById("cancelar-correo");

// Mostrar formulario
btnCorreo.addEventListener("click", () => {
  modalInfo.style.display = "none";
  formCorreo.style.display = "block";
});

// Cancelar formulario
btnCancelarCorreo.addEventListener("click", () => {
  formCorreo.style.display = "none";
  modalInfo.style.display = "block";
});

// Enviar correo
btnEnviarCorreo.addEventListener("click", () => {
  const nombre = document.getElementById("f-nombre").value;
  const fecha = document.getElementById("f-fecha").value;
  const lugar = document.getElementById("f-lugar").value;
  const descripcion = document.getElementById("f-descripcion").value;
  const hora = document.getElementById("f-hora").value;
  const recordatorios = document.getElementById("f-recordatorios").value;

  const paquete = modalNombre.textContent;

  const cuerpo = encodeURIComponent(
    `Solicitud de reserva\n\n` +
    `Paquete: ${paquete}\n` +
    `Encargado: ${nombre}\n` +
    `Fecha del evento: ${fecha}\n` +
    `Lugar: ${lugar}\n` +
    `Descripción: ${descripcion}\n` +
    `Hora sugerida: ${hora}\n` +
    `¿Desea recordatorios?: ${recordatorios}\n`
  );

  // Cambia este correo si lo deseas
  const correoDestino = "alejosshow2@gmail.com";

  window.location.href = `mailto:${correoDestino}?subject=Reserva paquete ${paquete}&body=${cuerpo}`;
});

// -------------------- MOSTRAR MODAL --------------------
function mostrarModal(i) {
  const p = paquetes[i];

  modalNombre.textContent = p.nombre;
  modalDesc.textContent = p.desc;
  modalPrecio.textContent = p.precio;

  // Mensaje automático para WhatsApp
  const mensaje = encodeURIComponent(
    `Hola, quiero reservar el paquete "${p.nombre}". ¿Está disponible?`
  );

  // Número oficial (puedes cambiarlo aquí)
  const numero = "3123617813";

  // Enlace dinámico
  document.getElementById("modal-whatsapp").href =
    `https://wa.me/57${numero}?text=${mensaje}`;

  modal.style.display = "flex";
}


// Cerrar modal
cerrarModal.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});

// -------------------- BUSCADOR --------------------
buscador.addEventListener("input", e => {
  const texto = e.target.value.toLowerCase();
  const filtrados = paquetes.filter(p =>
    p.nombre.toLowerCase().includes(texto)
  );
  mostrarServicios(filtrados);
});

// Inicializar catálogo
mostrarServicios(paquetes);
