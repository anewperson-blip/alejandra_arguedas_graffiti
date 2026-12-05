// ===== Funciones comunes =====
const raiz = document.body.dataset.raiz;
const estado = document.querySelector(".estado");
const ventana = document.querySelector(".ventana");
const cuerpoVentana = document.querySelector(".ventana-cuerpo");

const imagen = (nombre) => `${raiz}assets/img/${nombre}`;

// Los guardados se conservan en el navegador (localStorage).
let memoria = [];
function leerGuardados() {
  try { return JSON.parse(localStorage.getItem("muro-guardados")) || memoria; }
  catch { return memoria; }
}
function escribirGuardados(lista) {
  memoria = lista;
  try { localStorage.setItem("muro-guardados", JSON.stringify(lista)); } catch {}
}
const estaGuardado = (id) => leerGuardados().some((g) => g.id === id);

// url: ruta contada desde la carpeta principal del proyecto.
function alternarGuardado(item) {
  const lista = leerGuardados();
  const existe = lista.some((g) => g.id === item.id);
  escribirGuardados(existe ? lista.filter((g) => g.id !== item.id) : [...lista, item]);
  return !existe;
}

function botonGuardar(item, clase = "corazon", textos = ["♥", "♥"]) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = clase;
  const pintar = (activo) => {
    boton.classList.toggle("guardado", activo);
    boton.setAttribute("aria-pressed", activo);
    boton.setAttribute("aria-label", `${activo ? "Quitar de" : "Añadir a"} guardados: ${item.titulo}`);
    boton.textContent = textos[activo ? 1 : 0];
  };
  pintar(estaGuardado(item.id));
  boton.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    pintar(alternarGuardado(item));
  });
  return boton;
}

function crear(etiqueta, clase, html = "") {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  el.innerHTML = html;
  return el;
}

function abrirVentana(html) {
  cuerpoVentana.innerHTML = html;
  if (!ventana.open) ventana.showModal();
}
document.querySelector(".cerrar").addEventListener("click", () => ventana.close());
ventana.addEventListener("click", (e) => { if (e.target === ventana) ventana.close(); });

function mostrarGuardados() {
  const lista = leerGuardados();
  abrirVentana("<h2>Mis guardados</h2>" + (lista.length ? "" : "<p>Todavía no guardaste nada.</p>"));
  for (const g of lista) {
    const fila = crear("div", "guardado-item", `<a href="${raiz}${g.url}">${g.titulo}</a>`);
    const quitar = crear("button", "etiqueta", "Quitar");
    quitar.addEventListener("click", () => { alternarGuardado(g); location.reload(); });
    fila.append(quitar);
    cuerpoVentana.append(fila);
  }
}
document.querySelector(".btn-guardados").addEventListener("click", mostrarGuardados);

document.querySelector(".volver")?.addEventListener("click", () => {
  if (history.length > 1) history.back();
  else location.href = `${raiz}index.html`;
});

// Botones de filtro: un segundo clic quita el filtro.
function crearFiltros(contenedor, nombres, alCambiar) {
  let actual = null;
  for (const nombre of nombres) {
    const b = crear("button", "etiqueta", nombre);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      actual = actual === nombre ? null : nombre;
      for (const otro of contenedor.children) otro.setAttribute("aria-pressed", otro.textContent === actual);
      alCambiar(actual);
    });
    contenedor.append(b);
  }
}

function crearPuntos(contenedor, total, alElegir) {
  const marcar = (n) => [...contenedor.children].forEach((p, i) => p.setAttribute("aria-current", i === n));
  for (let i = 0; i < total; i++) {
    const p = crear("button");
    p.type = "button";
    p.setAttribute("aria-label", `Imagen ${i + 1}`);
    p.addEventListener("click", () => { marcar(i); alElegir(i); });
    contenedor.append(p);
  }
  marcar(0);
  return marcar;
}

// ===== Esta ventana =====
function pintar(datos) {
  document.querySelector(".perfil img").src = imagen(datos.artista.avatar);
  document.querySelector("h1").textContent = datos.artista.nombre;
  const banner = document.querySelector(".banner");
  const verBanner = (i) => { banner.src = imagen(datos.banners[i].imagen); banner.alt = datos.banners[i].alt; };
  crearPuntos(document.querySelector(".puntos"), datos.banners.length, verBanner);
  verBanner(0);

  const tarjetas = datos.obras.map((o) => {
    const t = crear("article", o.ancha ? "obra ancha" : "obra", `
      <a href="detalle-pieza.html"><img src="${imagen(o.imagen)}" alt="${o.titulo}"></a>
      <h3>${o.titulo}</h3><p>${datos.artista.nombre}</p>`);
    t.querySelector("a").addEventListener("click", (e) => {
      e.preventDefault();
      abrirVentana(`<h2>${o.titulo}</h2><img src="${imagen(o.imagen)}" alt=""><p>${datos.artista.nombre} · ${o.estilo}</p><a class="etiqueta" href="detalle-pieza.html">Ver una pieza en detalle</a>`);
    });
    t.append(botonGuardar({ id: o.id, titulo: o.titulo, url: "pages/artistas.html" }));
    document.querySelector(".obras").append(t);
    return [o, t];
  });
  crearFiltros(document.querySelector(".filtros"), datos.filtros, (f) => {
    for (const [o, t] of tarjetas) t.hidden = f !== null && o.estilo !== f;
  });
}

// Recorre categorias > subcategorias > eventos (estructura de eventos-init.json).
function recorrer(datos) {
  const lista = [];
  for (const categoria of datos.categorias) {
    for (const subcategoria of categoria.subcategorias) {
      for (const evento of subcategoria.eventos) {
        lista.push({ ...evento, categoria: categoria.nombre, subcategoria: subcategoria.nombre });
      }
    }
  }
  return lista;
}
const deCategoria = (datos, nombre) => recorrer(datos).filter((e) => e.categoria === nombre);
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

function adaptar(datos) {
  return {
    ...datos.pagina,
    banners: deCategoria(datos, "Banner").map((e) => ({ imagen: e.imagen, alt: e.titulo })),
    obras: deCategoria(datos, "Obras").sort((a, b) => a.orden - b.orden).map((e) => ({ ...e, estilo: e.subcategoria })),
  };
}

async function cargar() {
  const respuesta = await fetch(`${raiz}data/artistas.json`);
  if (!respuesta.ok) throw new Error(`No se pudo cargar la información. Código ${respuesta.status}`);
  estado.textContent = "";
  pintar(adaptar(await respuesta.json()));
}

cargar().catch((error) => {
  estado.textContent = location.protocol === "file:"
    ? "Abre el proyecto con Live Server: con doble clic el navegador no deja leer el JSON."
    : error.message;
});
