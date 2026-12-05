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
  const pista = document.querySelector(".pista");
  for (const d of datos.destacados) {
    pista.append(crear("a", "diapositiva", `
      <img src="${imagen(d.imagen)}" alt="${d.alt}">
      <div><h3>Las ideas también <span>pintan paredes.</span></h3><p>${datos.lema}</p></div>`));
    pista.lastElementChild.href = `pages/${d.enlace}`;
  }
  const paso = () => pista.children[1].offsetLeft - pista.children[0].offsetLeft;
  const marcar = crearPuntos(document.querySelector(".puntos"), datos.destacados.length,
    (i) => pista.scrollTo({ left: i * paso(), behavior: "smooth" }));
  pista.addEventListener("scroll", () => marcar(Math.round(pista.scrollLeft / paso())));

  for (const ev of datos.eventos) {
    const tarjeta = crear("article", "evento", `
      <a class="fecha" href="pages/agenda.html"><small>${ev.mes}</small><strong>${ev.dia}</strong></a>
      <a class="info" href="pages/agenda.html"><h3>${ev.titulo}</h3><p>${ev.tipo}</p><p>${ev.ciudad}</p></a>`);
    tarjeta.append(botonGuardar({ id: ev.id, titulo: ev.titulo, url: "pages/agenda.html" }, "marcar", ["☆", "★"]));
    document.querySelector(".eventos").append(tarjeta);
  }
  for (const p of datos.galeria) {
    const a = crear("a", "pieza", `<img src="${imagen(p.imagen)}" alt="${p.titulo}">`);
    a.href = `pages/detalle-pieza.html?id=${p.id}`;
    document.querySelector(".galeria").append(a);
  }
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
    lema: datos.pagina.lema,
    destacados: deCategoria(datos, "Destacados").map((e) => ({ imagen: e.imagen, alt: e.titulo, enlace: e.enlace })),
    eventos: deCategoria(datos, "Próximos eventos").map((e) => {
      const [, mes, dia] = e.fecha.split("-");
      return { id: e.id, titulo: e.titulo, tipo: e.descripcion, ciudad: e.lugar, dia, mes: MESES[mes - 1].toUpperCase() };
    }),
    galeria: deCategoria(datos, "Galería destacada"),
  };
}

async function cargar() {
  const respuesta = await fetch(`${raiz}data/inicio.json`);
  if (!respuesta.ok) throw new Error(`No se pudo cargar la información. Código ${respuesta.status}`);
  estado.textContent = "";
  pintar(adaptar(await respuesta.json()));
}

cargar().catch((error) => {
  estado.textContent = location.protocol === "file:"
    ? "Abre el proyecto con Live Server: con doble clic el navegador no deja leer el JSON."
    : error.message;
});
