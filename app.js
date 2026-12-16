const TELEFONO_WHATSAPP = "5491132045958";
const DESCUENTO_LANZAMIENTO = 0.10;

const productos = [
  {
    id: 1,
    nombre: "Remeras Compresoras",
    categoria: "Remeras",
    precio: 16500,
    imagenes: [
      "assets/remerasCompresoras.webp",
      "assets/compresorasTryOn.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Remera compresora de calce ajustado ideal para entrenar o armar looks urbanos.",
    colores: ["Blanco", "Negro", "Azul Oscuro", "Gris Melange", "Bordo", "Beige"],
    talles: ["1", "2"],
    especificaciones: [
      "Material: Algodón con lycra",
      "Calce: Compresor",
      "Talles disponibles: 1 y 2"
    ]
  },
  {
    id: 2,
    nombre: "Set de Compresión Suplex Remera + Short",
    categoria: "Sets",
    precio: 39000,
    imagenes: [
      "assets/setCompresionSuplex.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Conjunto de remera y short en suplex de compresión cómoda y flexible.",
    colores: ["Rojo", "Negro", "Lila", "Rosa Claro", "Marrón", "Amarillo Claro", "Celeste", "Azul"],
    talles: ["S/M", "L/XL"],
    especificaciones: [
      "Incluye: Remera + Short",
      "Material: 75% Nylon, 25% Spandex",
      "Talles disponibles: S/M y L/XL"
    ]
  },
  {
    id: 3,
    nombre: "Set DUPE DFYNE Top + Short",
    categoria: "Sets",
    precio: 45000,
    imagenes: [
      "assets/setDfyneAtras.webp",
      "assets/setDfyneFrente.webp",
      "assets/setDfyneS.webp",
      "assets/setDfyneM.webp",
      "assets/setDfyneL.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Conjunto deportivo estilo DFYNE con top y short de excelente sujeción y diseño.",
    colores: ["Azul", "Negro", "Gris", "Verde Manzana", "Violeta", "Marrón Claro"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Incluye: Top + Short",
      "Estilo: Dupe DFYNE",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 4,
    nombre: "Set PRINT Top + Short",
    categoria: "Sets",
    precio: 45000,
    imagenes: [
      "assets/setPrint.mp4",
      "assets/setPrintTryOn.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Conjunto estampado de top y short con un calce súper favorecedor.",
    colores: ["Blanco", "Rosa", "Chocolate", "Gris Oscuro", "Azul Oscuro"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Incluye: Top + Short",
      "Diseño: Print",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 5,
    nombre: "Catsuit Suplex sin Frunce",
    categoria: "Catsuits",
    precio: 27000,
    imagenes: [
      "assets/catsuitSuplexSinFrunce.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Catsuit en suplex liso sin frunce, de línea limpia y adaptable al cuerpo.",
    colores: ["Celeste", "Azul", "Petróleo", "Negro", "Gris", "Rosa", "Violeta"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Tela: Suplex",
      "Detalle: Sin frunce",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 6,
    nombre: "Catsuit Acanalado con Frunce",
    categoria: "Catsuits",
    precio: 27000,
    imagenes: [
      "assets/catsuitAcanaladoFrente.webp",
      "assets/catsuitAcanaladoAtras.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Catsuit de textura acanalada con detalle de frunce para realzar la silueta.",
    colores: ["Negro con Blanco"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Textura: Acanalada",
      "Detalle: Con frunce",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 7,
    nombre: "Short Batik con Push Up",
    categoria: "Shorts",
    precio: 18000,
    imagenes: [
      "assets/shortBatikPushUp.webp",
      "assets/shortBatikPushUpS.webp",
      "assets/shortBatikPushUpM.webp",
      "assets/shortBatikPushUpL.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short estampado batik con efecto push up para entrenar o usar a diario.",
    colores: [
      "Celeste con Azul",
      "Verde con Negro",
      "Negro con Blanco",
      "Gris con Negro",
      "Rosa con Fucsia",
      "Violeta con Negro"
    ],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Estampa: Batik",
      "Efecto: Con push up",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 8,
    nombre: "Short Corazón Morley (sin push up)",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortCorazonMorley.webp",
      "assets/shortCorazonMorleyColores.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short en tela morley con corte corazón y calce cómodo sin push up.",
    colores: ["Chocolate", "Petróleo", "Borgoña", "Negro"],
    talles: ["1", "2", "3", "4"],
    especificaciones: [
      "Tela: Morley",
      "Corte: Corazón (sin push up)",
      "Talles disponibles: 1, 2, 3 y 4"
    ]
  },
  {
    id: 9,
    nombre: "Short Cintura Cruzada Vivo (sin push up)",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortCinturaCruzadaVivo.webp",
      "assets/shortCinturaCruzadaVivoColores.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short con cintura cruzada y detalle de vivo, sin push up.",
    colores: [
      "Celeste",
      "Azul",
      "Petróleo",
      "Negro",
      "Gris",
      "Rosa",
      "Violeta",
      "Chocolate",
      "Marrón Claro"
    ],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Diseño: Cintura cruzada con vivo",
      "Efecto: Sin push up",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 10,
    nombre: "Set Doble Top + Short",
    categoria: "Sets",
    precio: 33000,
    imagenes: [
      "assets/setDobleTop.webp",
      "assets/setDobleTop2.webp",
      "assets/setDobleTop1.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Set que incluye un top y un short, ambos de tejido suave y elástico, sin push up.",
    colores: ["Verde Claro", "Gris", "Negro", "Celeste", "Marron", "Rosa"],
    talles: ["S/M", "L/XL"],
    especificaciones: [
      "Textura: Nylon",
      "Efecto: Sin push up",
      "Talles disponibles: S/M y L/XL"
    ]
  },
  {
    id: 11,
    nombre: "Short Seamless Push Up",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortSeamlessPushUp.webp",
      "assets/shortSeamlessPushUpColores.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short seamless sin costuras marcadas y con efecto push up.",
    colores: ["Azul", "Petróleo", "Negro", "Gris", "Lila", "Chocolate", "Verde Manzana"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Confección: Seamless",
      "Efecto: Push up",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 12,
    nombre: "Short Negro Push Up Morley",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortNegroPushUpMorley.webp",
      "assets/shortNegroPushUpMorleyAtras.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short negro en morley con efecto push up, un infaltable del placard.",
    colores: ["Negro"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Tela: Morley",
      "Efecto: Push up",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 13,
    nombre: "Short Negro Cintura Cruzada",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortNegroCinturaCruzada.webp",
      "assets/shortNegroCinturaCruzadaAtras.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short negro clásico con cintura cruzada para mayor comodidad y ajuste.",
    colores: ["Negro"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Color: Negro",
      "Detalle: Cintura cruzada",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 14,
    nombre: "Short Líneas con Push Up",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortLineasConPushUp.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short negro con detalle de líneas y efecto push up.",
    colores: ["Negro"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Detalle: Líneas",
      "Efecto: Con push up",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 15,
    nombre: "Short con Vivos sin Push Up",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortVivosSinPushUp.webp",
      "assets/shortVivosSinPushUpColores.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short con detalle de vivis contrastantes y calce sin push up.",
    colores: ["Rosa Oscuro", "Negro", "Rojo", "Azul Oscuro", "Rosa Claro", "Azul", "Gris"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Detalle: Vivis",
      "Efecto: Sin push up",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 16,
    nombre: "Short Suplex sin Push Up",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortSuplexSinPushUp.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short en suplex de gran adaptabilidad y comodidad, sin push up.",
    colores: [
      "Petróleo",
      "Celeste",
      "Lila",
      "Rojo",
      "Chocolate",
      "Negro",
      "Azul Oscuro",
      "Gris Oscuro"
    ],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Tela: Suplex",
      "Efecto: Sin push up",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 17,
    nombre: "Short Suplex Corte Corazón",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortSuplexCorteCorazon.webp",
      "assets/shortSuplexCorteCorazon2.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short en suplex con corte corazón para un entalle distinto y femenino.",
    colores: ["Blanco", "Azul Oscuro"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Tela: Suplex",
      "Corte: Corazón",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 18,
    nombre: "Short Suplex Cintura Cruzada",
    categoria: "Shorts",
    precio: 19000,
    imagenes: [
      "assets/shortSuplexCinturaCruzada.webp",
      "assets/shortSuplexCinturaCruzadaColores.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short en suplex clásico cintura cruzada, ideal para movimiento libre.",
    colores: ["Gris","Negro", "Azul", "Celeste"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Tela: Suplex",
      "Detalle: Cintura cruzada",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 19,
    nombre: "Short con Calza Corta Suplex",
    categoria: "Shorts",
    precio: 20000,
    imagenes: [
      "assets/shortConCalzaSuplex2.webp",
      "assets/shortConCalzaSuplex3.webp",
      "assets/shortConCalzaSuplex4.webp",
      "assets/shortConCalzaSuplex5.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Short con calza corta integrada en suplex para mayor seguridad al moverte.",
    colores: ["Blanco", "Azul Oscuro", "Violeta", "Negro", "Chocolate"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Tela: Suplex",
      "Incluye: Calza corta integrada",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 20,
    nombre: "Set  Suplex Pollera + Top",
    categoria: "Sets",
    precio: 40000,
    imagenes: [
      "assets/setPollerayTop.webp",
      "assets/setPollerayTop2.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Set  Suplex Pollera + Top",
    colores: ["Beige", "Azul", "Negro"],
    talles: ["S", "M", "L"],
    especificaciones: [
      "Prenda: Pollera y top",
      "Tela: Suplex",
      "Talles disponibles: S, M y L"
    ]
  },
  {
    id: 21,
    nombre: "Capri Suplex Alo",
    categoria: "Capris",
    precio: 27000,
    imagenes: [
      "assets/capriAlo.webp",
      "assets/capriAlo2.webp",
      
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Calza capri en suplex estilo Alo, cómoda y estilizada para el día a día.",
    colores: ["Azul Marino", "Gris Oscuro", "Celeste", "Rosado", "Marrón Claro", "Verde Claro"],
    talles: ["S/M", "L/XL"],
    especificaciones: [
      "Largo: Capri",
      "Tela: Suplex estilo Alo",
      "Talles disponibles: S/M y L/XL"
    ]
  },
  {
    id: 22,
    nombre: "Set Halter Top + Short",
    categoria: "Sets",
    precio: 29000,
    imagenes: [
      "assets/setHalter1.webp",
      "assets/setHalter.webp",

    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Set Halter Top + Short en morley, fresca, suave, cómoda y transpirable.",
    colores: ["Rojo", "Celeste", "Violeta", "Gris"],
    talles: [ "S", "M", "L"],
    especificaciones: [
      "Diseño: Tableada con short interno",
      "Tela: Suplex",
      "Talles disponibles: desde S hasta L"
    ]
  },
  {
    id: 23,
    nombre: "Pollera Short Suplex",
    categoria: "Polleras Short",
    precio: 24000,
    imagenes: [
      "assets/polleraShortSuplex.webp",
      "assets/polleraShortSuplexColores.webp"
    ],
    tablaTalles: "assets/tablaTalles.webp",
    descripcion: "Pollera short en suplex con calce práctico y femenino.",
    colores: ["Negro", "Rojo", "Azul Petróleo", "Gris Oscuro", "Rosa"],
    talles: ["S/M", "L/XL"],
    especificaciones: [
      "Prenda: Pollera short",
      "Tela: Suplex",
      "Talles disponibles: S/M y L/XL"
    ]
  }
];
let carrito = [];
let observadorVideos = null;

const contenedorProductos = document.getElementById("lista-productos");
const contadorCarrito = document.getElementById("contador-carrito");
const itemsCarrito = document.getElementById("items-carrito");
const totalCarrito = document.getElementById("total-carrito");
const panelCarrito = document.getElementById("panel-carrito");
const modalSpecs = document.getElementById("modal-specs");

function esVideo(ruta) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(ruta);
}

function configurarAutoplayVideos() {
  if (observadorVideos) {
    observadorVideos.disconnect();
  }

  observadorVideos = new IntersectionObserver(
    (entradas) => {
      for (let i = 0; i < entradas.length; i++) {
        const entrada = entradas[i];
        const video = entrada.target;
        if (video.tagName !== "VIDEO") continue;

        if (entrada.isIntersecting) {
          video.muted = true;
          video.loop = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    },
    { threshold: 0.45 }
  );

  const videos = document.querySelectorAll(".card-media video");
  for (let i = 0; i < videos.length; i++) {
    observadorVideos.observe(videos[i]);
  }
}

function renderMediaElemento(ruta, alt, idAttr, indice, idProd) {
  if (esVideo(ruta)) {
    return `
      <video
        id="${idAttr}"
        data-index="${indice}"
        src="${ruta}"
        muted
        loop
        playsinline
        controls
        preload="metadata"
      ></video>
    `;
  }

  return `
    <img
      id="${idAttr}"
      data-index="${indice}"
      src="${ruta}"
      alt="${alt}"
      onclick="verEspecificaciones(${idProd})"
    />
  `;
}

function buscarProductoPorId(id) {
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id === id) {
      return productos[i];
    }
  }
  return null;
}

function toggleTablaTalles(id) {
  const panel = document.getElementById(`tabla-talles-${id}`);
  const icono = document.getElementById(`icono-talles-${id}`);
  if (!panel) return;

  const estaOculto = panel.classList.contains("oculto");
  if (estaOculto) {
    panel.classList.remove("oculto");
    if (icono) icono.textContent = "▲";
  } else {
    panel.classList.add("oculto");
    if (icono) icono.textContent = "▼";
  }
}

function cambiarFotoCard(id, direccion) {
  const prod = buscarProductoPorId(id);
  if (!prod || prod.imagenes.length <= 1) return;

  const actualEl = document.getElementById(`card-media-item-${id}`);
  const contadorEl = document.getElementById(`card-count-${id}`);
  if (!actualEl) return;

  const indiceAnterior = parseInt(actualEl.dataset.index || "0", 10);
  const nuevoIndice =
    (indiceAnterior + direccion + prod.imagenes.length) % prod.imagenes.length;

  const nuevaRuta = prod.imagenes[nuevoIndice];
  const nuevoHtml = renderMediaElemento(
    nuevaRuta,
    prod.nombre,
    `card-media-item-${id}`,
    nuevoIndice,
    prod.id
  );

  const temp = document.createElement("div");
  temp.innerHTML = nuevoHtml.trim();
  const nuevoEl = temp.firstElementChild;

  actualEl.replaceWith(nuevoEl);

  if (contadorEl) {
    contadorEl.textContent = `${nuevoIndice + 1}/${prod.imagenes.length}`;
  }

  configurarAutoplayVideos();
}
function calcularPrecioConDescuento(precioBase) {
  return Math.round(precioBase * (1 - DESCUENTO_LANZAMIENTO));
}

function formatearPrecio(valor) {
  return `$${valor.toLocaleString("es-AR")}`;
}function mostrarProductos() {
  contenedorProductos.innerHTML = "";

  for (let i = 0; i < productos.length; i++) {
    const prod = productos[i];
    const mediaPrincipal = prod.imagenes[0];
    const tieneVarias = prod.imagenes.length > 1;
    const precioFinal = calcularPrecioConDescuento(prod.precio);

    const htmlPrecio =
      typeof DESCUENTO_LANZAMIENTO !== "undefined" && DESCUENTO_LANZAMIENTO > 0
        ? `<p class="precio"><span class="precio-original">${formatearPrecio(prod.precio)}</span>${formatearPrecio(precioFinal)}</p>`
        : `<p class="precio">${formatearPrecio(prod.precio)}</p>`;

    const controlesGaleria = tieneVarias
      ? `
        <button type="button" class="btn-foto-nav btn-foto-prev" onclick="cambiarFotoCard(${prod.id}, -1)" aria-label="Anterior">&#10094;</button>
        <button type="button" class="btn-foto-nav btn-foto-next" onclick="cambiarFotoCard(${prod.id}, 1)" aria-label="Siguiente">&#10095;</button>
        <span id="card-count-${prod.id}" class="indicador-fotos">1/${prod.imagenes.length}</span>
      `
      : "";

    const bloqueTablaTalles = prod.tablaTalles
      ? `
        <div class="tabla-talles-box">
          <button
            type="button"
            class="btn-tabla-talles"
            onclick="toggleTablaTalles(${prod.id})"
            aria-controls="tabla-talles-${prod.id}"
          >
            <span>Tabla de talles</span>
            <span id="icono-talles-${prod.id}">▼</span>
          </button>
          <div id="tabla-talles-${prod.id}" class="tabla-talles-contenido oculto">
            <img src="${prod.tablaTalles}" alt="Tabla de talles - ${prod.nombre}" />
          </div>
        </div>
      `
      : "";

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div>
        <div id="card-media-${prod.id}" class="card-media">
          ${renderMediaElemento(mediaPrincipal, prod.nombre, `card-media-item-${prod.id}`, 0, prod.id)}
          ${controlesGaleria}
        </div>
        <h3>${prod.nombre}</h3>
        ${htmlPrecio}
        ${bloqueTablaTalles}
      </div>
      <div class="card-acciones">
        <button class="btn-secundario" onclick="verEspecificaciones(${prod.id})">Ver más</button>
        <button class="btn-primario" onclick="agregarAlCarrito(${prod.id})">Agregar</button>
      </div>
    `;
    contenedorProductos.appendChild(card);
  }

  configurarAutoplayVideos();
}

function verEspecificaciones(id) {
  const productoEncontrado = buscarProductoPorId(id);
  if (!productoEncontrado) return;

  const imgPrincipal = document.getElementById("spec-img");
  const galeria = document.getElementById("spec-galeria");

  imgPrincipal.src = productoEncontrado.imagenes[0];
  imgPrincipal.alt = productoEncontrado.nombre;

  galeria.innerHTML = "";
  if (productoEncontrado.imagenes.length > 1) {
    for (let i = 0; i < productoEncontrado.imagenes.length; i++) {
      const ruta = productoEncontrado.imagenes[i];
      const thumb = document.createElement("img");
      thumb.src = ruta;
      thumb.alt = `${productoEncontrado.nombre} foto ${i + 1}`;
      if (i === 0) thumb.classList.add("activa");

      thumb.onclick = function () {
        imgPrincipal.src = ruta;
        const todas = galeria.querySelectorAll("img");
        for (let j = 0; j < todas.length; j++) {
          todas[j].classList.remove("activa");
        }
        thumb.classList.add("activa");
      };

      galeria.appendChild(thumb);
    }
  }

  const tieneDescuento =
    typeof DESCUENTO_LANZAMIENTO !== "undefined" && DESCUENTO_LANZAMIENTO > 0;
  const precioFinal = tieneDescuento
    ? calcularPrecioConDescuento(productoEncontrado.precio)
    : productoEncontrado.precio;

  document.getElementById("spec-nombre").textContent = productoEncontrado.nombre;
  document.getElementById("spec-precio").innerHTML = tieneDescuento
    ? `<span class="precio-original">${formatearPrecio(productoEncontrado.precio)}</span>${formatearPrecio(precioFinal)}`
    : formatearPrecio(productoEncontrado.precio);
  document.getElementById("spec-descripcion").textContent = productoEncontrado.descripcion;

  const lista = document.getElementById("spec-lista");
  lista.innerHTML = "";

  for (let i = 0; i < productoEncontrado.especificaciones.length; i++) {
    const li = document.createElement("li");
    li.textContent = productoEncontrado.especificaciones[i];
    lista.appendChild(li);
  }

  const liColores = document.createElement("li");
  liColores.innerHTML = `<strong>Colores disponibles:</strong> ${productoEncontrado.colores.join(", ")}`;
  lista.appendChild(liColores);

  const liTalles = document.createElement("li");
  liTalles.innerHTML = `<strong>Talles disponibles:</strong> ${productoEncontrado.talles.join(", ")}`;
  lista.appendChild(liTalles);

  const selectorExtra = document.getElementById("spec-variantes");
  let opcionesColor = "";
  for (let i = 0; i < productoEncontrado.colores.length; i++) {
    const c = productoEncontrado.colores[i];
    opcionesColor += `<option value="${c}">${c}</option>`;
  }

  let opcionesTalle = "";
  for (let i = 0; i < productoEncontrado.talles.length; i++) {
    const t = productoEncontrado.talles[i];
    opcionesTalle += `<option value="${t}">${t}</option>`;
  }

  selectorExtra.innerHTML = `
    <label for="spec-color" class="variant-label">Color:</label>
    <select id="spec-color" class="variant-select">
      ${opcionesColor}
    </select>
    <label for="spec-talle" class="variant-label">Talle:</label>
    <select id="spec-talle" class="variant-select">
      ${opcionesTalle}
    </select>
  `;

  document.getElementById("spec-agregar").onclick = function () {
    const colorElegido = document.getElementById("spec-color").value;
    const talleElegido = document.getElementById("spec-talle").value;
    agregarAlCarrito(productoEncontrado.id, colorElegido, talleElegido);
    modalSpecs.classList.add("oculto");
  };

  modalSpecs.classList.remove("oculto");
}

function agregarAlCarrito(id, colorSeleccionado, talleSeleccionado) {
  const prod = buscarProductoPorId(id);
  if (!prod) return;

  const color = colorSeleccionado || prod.colores[0] || "A consultar";
  const talle = talleSeleccionado || prod.talles[0] || "A consultar";
  const claveVariante = `${prod.id}__${color}__${talle}`;

  let existe = false;
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].claveVariante === claveVariante) {
      carrito[i].cantidad += 1;
      existe = true;
      break;
    }
  }

  if (!existe) {
    carrito.push({
      claveVariante: claveVariante,
      id: prod.id,
      nombre: prod.nombre,
      precio: prod.precio,
      color: color,
      talle: talle,
      cantidad: 1
    });
  }

  actualizarCarrito();
}

function cambiarCantidad(claveVariante, delta) {
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].claveVariante === claveVariante) {
      carrito[i].cantidad += delta;
      if (carrito[i].cantidad <= 0) {
        carrito.splice(i, 1);
      }
      break;
    }
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  itemsCarrito.innerHTML = "";
  let totalUnidades = 0;
  let totalPrecio = 0;

  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];
    totalUnidades += item.cantidad;
    totalPrecio += item.precio * item.cantidad;

    const div = document.createElement("div");
    div.className = "item-carrito";
    div.innerHTML = `
      <div>
        <strong>${item.nombre}</strong>
        <div class="item-variante">Color: ${item.color} | Talle: ${item.talle}</div>
        <p>$${(item.precio * item.cantidad).toLocaleString("es-AR")}</p>
      </div>
      <div class="controles-cantidad">
        <button onclick="cambiarCantidad('${item.claveVariante}', -1)">-</button>
        <span>${item.cantidad}</span>
        <button onclick="cambiarCantidad('${item.claveVariante}', 1)">+</button>
      </div>
    `;
    itemsCarrito.appendChild(div);
  }

  contadorCarrito.textContent = totalUnidades;
  totalCarrito.textContent = `$${totalPrecio.toLocaleString("es-AR")}`;
}

document.getElementById("btn-whatsapp").addEventListener("click", function () {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  const nombreCliente = document.getElementById("cliente-nombre").value.trim();
  const notaCliente = document.getElementById("cliente-nota").value.trim();

  if (!nombreCliente) {
    alert("Por favor ingresá tu nombre para enviar el pedido.");
    return;
  }

  let mensaje = `Hola closet by katti (@katisoler_)! Quiero hacer este pedido:\n\n`;
  let total = 0;

  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    mensaje += `- ${item.cantidad}x ${item.nombre} (Color: ${item.color}, Talle: ${item.talle}) - $${subtotal.toLocaleString("es-AR")}\n`;
  }

  mensaje += `\n*Total: $${total.toLocaleString("es-AR")}*\n`;
  mensaje += `*Cliente:* ${nombreCliente}\n`;
  if (notaCliente) {
    mensaje += `*Nota/Dirección:* ${notaCliente}\n`;
  }
  mensaje += `\n¿Cómo coordinamos el pago y la entrega?`;

  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});

document.getElementById("btn-abrir-carrito").onclick = () => panelCarrito.classList.remove("oculto");
document.getElementById("cerrar-carrito").onclick = () => panelCarrito.classList.add("oculto");
document.getElementById("cerrar-specs").onclick = () => modalSpecs.classList.add("oculto");

mostrarProductos();