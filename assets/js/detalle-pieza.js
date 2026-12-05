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
  const id = new URLSearchParams(location.search).get("id");
  const pieza = id ? datos.piezas.find((p) => p.id === id) : datos.piezas[0];
  if (!pieza) { estado.textContent = "No se encontró la pieza solicitada."; return; }

  document.querySelector("h1").textContent = pieza.titulo;
  document.querySelector(".descripcion").textContent = pieza.descripcion;
  document.querySelector(".autor span").textContent = datos.autor.nombre;
  document.querySelector(".autor img").src = imagen(datos.autor.avatar);
  for (const t of pieza.etiquetas) {
    const a = crear("a", "etiqueta", t);
    a.href = `estilos.html?estilo=${encodeURIComponent(t)}`;
    document.querySelector(".etiquetas").append(a);
  }

  const principal = document.querySelector(".principal");
  const miniaturas = document.querySelector(".miniaturas");
  let actual = 0;
  function ver(n) {
    actual = (n + pieza.imagenes.length) % pieza.imagenes.length;
    principal.src = imagen(pieza.imagenes[actual]);
    principal.alt = `${pieza.titulo}, imagen ${actual + 1}`;
    [...miniaturas.children].forEach((b, i) => b.setAttribute("aria-current", i === actual));
  }
  pieza.imagenes.forEach((nombre, i) => {
    const b = crear("button", "", `<img src="${imagen(nombre)}" alt="Ver imagen ${i + 1}">`);
    b.addEventListener("click", () => ver(i));
    miniaturas.append(b);
  });
  ver(0);
  document.querySelector(".atras").addEventListener("click", () => ver(actual - 1));
  principal.addEventListener("click", () => ver(actual + 1));
  document.querySelector(".visor").append(botonGuardar({ id: pieza.id, titulo: pieza.titulo, url: `pages/detalle-pieza.html?id=${pieza.id}` }));

  const lista = document.querySelector(".comentarios");
  function comentar(c) {
    const tarjeta = crear("article", "comentario", `<header></header><p></p>`);
    tarjeta.querySelector("header").innerHTML =
      (c.avatar ? `<img src="${imagen(c.avatar)}" alt="">` : `<span class="inicial">Tú</span>`) +
      `<div><strong>${c.nombre}</strong><small>${c.fecha}</small></div>`;
    tarjeta.querySelector("p").textContent = c.texto;
    lista.append(tarjeta);
  }
  datos.comentarios.forEach(comentar);
  document.querySelector(".nuevo").addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = e.target.texto.value.trim();
    if (!texto) return;
    comentar({ nombre: "Tú", fecha: new Date().toLocaleDateString("es-BO"), texto });
    e.target.reset();
  });
  document.querySelector(".ficha").hidden = false;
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
    autor: datos.pagina.autor,
    piezas: deCategoria(datos, "Piezas"),
    comentarios: deCategoria(datos, "Comentarios").map((e) => ({
      nombre: e.artista, avatar: e.avatar, texto: e.descripcion, fecha: e.fecha.split("-").reverse().join("/"),
    })),
  };
}

async function cargar() {
  const respuesta = await fetch(`${raiz}data/detalle-pieza.json`);
  if (!respuesta.ok) throw new Error(`No se pudo cargar la información. Código ${respuesta.status}`);
  estado.textContent = "";
  pintar(adaptar(await respuesta.json()));
}

cargar().catch((error) => {
  estado.textContent = location.protocol === "file:"
    ? "Abre el proyecto con Live Server: con doble clic el navegador no deja leer el JSON."
    : error.message;
});
