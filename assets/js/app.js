const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const ROOT = document.body.dataset.root || '';
const IDX = ROOT + 'index.html';
const L = ROOT ? IDX + '#/' : '#/';
const img = n => n ? `${ROOT}assets/img/${n}` : '';

const NAV = ['inicio', 'estilos', 'ejercicios', 'agenda', 'materiales'];
const cap = s => s[0].toUpperCase() + s.slice(1);

const BGS = {
  login: 'linear-gradient(160deg,#8a5258,#a04f7c 55%,#5b2ca0)',
  perfil: 'linear-gradient(#ffa05c,#f2767c 55%,#8a45b0)',
  inicio: 'linear-gradient(#ffa05c,#b9529a 55%,#5b2ca0)',
  detalle: 'linear-gradient(#ffa05c,#f07a86 50%,#6a3cb0)',
  estilos: 'linear-gradient(#ffb25c,#f2b5c8 40%,#b6c0ee)',
  estilo: 'linear-gradient(#ffb25c,#ff6fa8 55%,#7a7ae8)',
  artista: 'linear-gradient(#ffa05c,#e6a8c8 50%,#aab8ee)',
  ejercicios: 'linear-gradient(#f26b5c,#f9cd6b 30%,#f080b0 70%,#e85c8c)',
  ejercicio: 'linear-gradient(#f26b5c,#f9cd6b 25%,#f080b0 80%)',
  agenda: 'linear-gradient(#e87fcf,#c06bc0 40%,#5b2ca0 80%,#e6b020)',
  evento: 'linear-gradient(#d66fcf,#ff9a50 28%,#8a45b0 55%,#c8a030)',
  materiales: 'linear-gradient(#e6d36b,#e8cf6b 35%,#a855e8 100%)',
  material: 'linear-gradient(#e6d36b,#e8c07b 50%,#b05be8)'
};

document.addEventListener('error', e => {
  if (e.target.tagName == 'IMG') e.target.classList.add('noimg');
}, true);

/* =========================================================
   ESPACIOS PARA COLOCAR TUS IMÁGENES (assets/img/...)
   Solo cambia el nombre del archivo dentro de las comillas
   ========================================================= */
const IMGS = {
  // Generales
  logo: 'logo.png',
  avatar: 'avatar.jpg',
  comentarios: ['user1.jpg', 'user2.jpg', 'user3.jpg'],

  // Inicio
  inicioHero: ['hero1.jpg', 'hero2.jpg', 'hero3.jpg'],
  galeriaInicio: [
    'gal1.jpg', 'gal2.jpg', 'gal3.jpg', 'gal4.jpg',
    'gal5.jpg', 'gal6.jpg', 'gal7.jpg', 'gal8.jpg'
  ],

  // Perfil (10 colecciones, 3 fotos cada una)
  coleccionesPerfil: [
    ['col1-1.jpg', 'col1-2.jpg', 'col1-3.jpg'],
    ['col2-1.jpg', 'col2-2.jpg', 'col2-3.jpg'],
    ['col3-1.jpg', 'col3-2.jpg', 'col3-3.jpg'],
    ['col4-1.jpg', 'col4-2.jpg', 'col4-3.jpg'],
    ['col5-1.jpg', 'col5-2.jpg', 'col5-3.jpg'],
    ['col6-1.jpg', 'col6-2.jpg', 'col6-3.jpg'],
    ['col7-1.jpg', 'col7-2.jpg', 'col7-3.jpg'],
    ['col8-1.jpg', 'col8-2.jpg', 'col8-3.jpg'],
    ['col9-1.jpg', 'col9-2.jpg', 'col9-3.jpg'],
    ['col10-1.jpg', 'col10-2.jpg', 'col10-3.jpg']
  ],

  // Detalle (Inicio -> Detalle)
  detalleAutor: 'autor-det1.jpg',
  detalleFotos: ['det1-1.jpg', 'det1-2.jpg', 'det1-3.jpg', 'det1-4.jpg'],

  // Estilo (Estilos -> Detalle)
  estiloAutor: 'autor-est1.jpg',
  estiloFotos: ['est1-1.jpg', 'est1-2.jpg', 'est1-3.jpg', 'est1-4.jpg'],

  // Estilos (50 imágenes)
  estilosGrid: Array.from({ length: 50 }, (_, i) => `est${i + 1}.jpg`),

  // Artista
  artistaAvatar: 'autor-est1.jpg',
  artistaHero: ['artista-hero.jpg'],
  artistaGrid: [
    'art1.jpg', 'art2.jpg', 'art3.jpg', 'art4.jpg',
    'art5.jpg', 'art6.jpg', 'art7.jpg', 'art8.jpg',
    'art9.jpg', 'art10.jpg', 'art11.jpg', 'art12.jpg'
  ],

  // Ejercicios
  ejerciciosHero: ['ej-hero1.jpg', 'ej-hero2.jpg', 'ej-hero3.jpg'],
  ejercicioVideoPoster: 'video-poster.jpg',
  ejercicioVideo: 'ejercicio.mp4',
  ejercicioPasos: ['paso1.jpg', 'paso2.jpg', 'paso3.jpg', 'paso4.jpg'],

  // Materiales
  materialesHero: ['mat-hero1.jpg', 'mat-hero2.jpg'],
  materialesCatalogo: [
    'mat1.jpg', // Aerosoles
    'mat2.jpg', // Marcadores
    'mat3.jpg', // Boquillas
    'mat4.jpg', // Sketchbook
    'mat5.jpg', // Raspadores
    'mat6.jpg'  // Tiralineas
  ],
  materialFotos: ['posca-1.jpg', 'posca-2.jpg', 'posca-3.jpg', 'posca-4.jpg'],
  materialSimilares: ['sim1.jpg', 'sim2.jpg', 'sim3.jpg', 'sim4.jpg']
};

/* ---------- datos ---------- */
const DEFAULT_DATA = {
  "proximos": [
    { "mes": "AGO", "dia": "08", "titulo": "Taller de stencil", "sub": "Taller práctico", "lugar": "La Paz" },
    { "mes": "NOV", "dia": "22", "titulo": "Concurso de lettering", "sub": "Galería de artistas locales", "lugar": "Santa Cruz" },
    { "mes": "DIC", "dia": "12", "titulo": "Charla sobre materiales", "sub": "Taller para principiantes", "lugar": "La Paz" }
  ],
  "eventos": [
    { "id": 1, "n": "Evento 1", "titulo": "Introducción al lettering", "lugar": "La Paz", "dia": "12", "mes": "Nov", "anio": 2026, "hora": "2-3PM", "fila": 1 },
    {
      "id": 2,
      "n": "Evento 2",
      "titulo": "Taller de stencil",
      "lugar": "La Paz",
      "dia": "25",
      "mes": "Nov",
      "anio": 2026,
      "hora": "2-3PM",
      "fila": 1,
      "banner": "evento-banner.jpg",
      "subtitulo": "Aprende a crear plantillas, experimentar con formas y dar vida a tus propias composiciones mediante el stencil.",
      "heading": "Stencil para principiantes",
      "descripcion": "Aprende a diseñar y crear tus propias plantillas mediante técnicas básicas de stencil.",
      "fecha": "25 de noviembre de 2026",
      "horario": "2:00 a 3:00 p. m.",
      "nota": "No necesitas experiencia previa.",
      "materiales": "Lápiz, borrador, cartulina o acetato, cúter, cinta adhesiva y pintura en aerosol.",
      "foto": "evento-foto.jpg",
      "talleristas": [
        { "nombre": "Valeria Méndez", "rol": "Ilustradora independiente con experiencia en técnicas de esténcil", "foto": "tallerista1.jpg" },
        { "nombre": "Lucas Fernández", "rol": "Estudiante de Diseño Gráfico y artista urbano", "foto": "tallerista2.jpg" }
      ],
      "ubicacion": {
        "titulo": "Parque de las Culturas y de la Madre Tierra",
        "detalle": "Estación Central de Mi Teleférico (Línea Roja), en la zona del acceso del teleférico (antigua estación de trenes)",
        "foto": "ubicacion.jpg"
      }
    },
    { "id": 3, "n": "Evento 3", "titulo": "Charla sobre materiales", "lugar": "Santa Cruz", "dia": "30", "mes": "Nov", "anio": 2026, "hora": "2-3PM", "fila": 1 },
    { "id": 4, "n": "Evento 4", "titulo": "Encuentro de artistas urbanos", "lugar": "Cochabamba", "dia": "02", "mes": "Nov", "anio": 2026, "hora": "2-3PM", "fila": 2, "col": 3 },
    { "id": 5, "n": "Evento 5", "titulo": "Concurso de formas", "lugar": "La Paz", "dia": "09", "mes": "Nov", "anio": 2026, "hora": "2-3PM", "fila": 2 },
    { "id": 6, "n": "Evento 6", "titulo": "Crea tu primer stencil", "lugar": "La Paz", "dia": "15", "mes": "Nov", "anio": 2026, "hora": "2-3PM", "fila": 3 }
  ]
};

async function loadData() {
  for (const f of ['eventos.json', 'eventos-init.json']) {
    try {
      const r = await fetch(`${ROOT}data/${f}`);
      if (!r.ok) throw 0;
      const d = await r.json();
      localStorage.setItem('muro-eventos', JSON.stringify(d));
      return d;
    } catch (e) {}
  }
  try {
    const c = JSON.parse(localStorage.getItem('muro-eventos'));
    if (c && c.eventos) return c;
  } catch (e) {}
  return DEFAULT_DATA;
}

const COMS = [
  ['Luna', '08/11/2026', 'Me encanta cómo combinaste los colores, especialmente el contraste entre el fondo y las letras.'],
  ['Andrés', '09/11/2026', '¡Muy buen volumen! ¿Qué tipo de marcadores utilizaste? Me gustaría saber más de ellos'],
  ['Mika', '10/11/2026', 'Increíble trabajo!! Me gustaría aprender a hacer este tipo de letras, podrías subir un tutorial?']
];

const COMS2 = [
  ['Luna', '08/11/2026', 'Me encanta cómo se combinan los tonos rosados y azules. ¡El resultado es muy llamativo!'],
  ['Andrés', '09/11/2026', '¡Qué buen trabajo con las sombras y los contornos! Le dan mucha profundidad a las letras.'],
  ['Mika', '10/11/2026', 'Me gustaría aprender a hacer este tipo de lettering. ¿Podrías compartir un tutorial sobre cómo crear estos efectos?']
];

const comments = (l, t = 'Comentarios') => `
  <section class="com">
    <h2>${t}</h2>
    <div class="cgrid">
      ${l.map(([n, d, t], i) => `
        <div class="cm">
          <div class="h">
            <img src="${img(IMGS.comentarios[i])}" alt="${n}">
            <div><b>${n}</b><small>${d}</small></div>
          </div>
          ${t}
        </div>
      `).join('')}
    </div>
  </section>
`;

const header = a => `
  <header class="top">
    <a href="${L}inicio" class="logo">
      <img src="${img(IMGS.logo)}" alt="MURO" onerror="this.outerHTML='<span class=logo-txt>MURO</span>'">
    </a>
    <nav class="pill">
      ${NAV.map(n => `<a href="${L}${n}" class="${n == a ? 'on' : ''}">${cap(n)}</a>`).join('')}
    </nav>
    <a href="${L}perfil" class="avatar">
      <img src="${img(IMGS.avatar)}" alt="Avatar">
    </a>
  </header>
`;

const hero = (t, list, sub = 'Descubre estilos, aprende técnicas y encuentra tu propia forma de expresarte a través del graffiti.') => `
  <div class="hero">
    <div class="in">
      <img class="car" data-car="${list.join(',')}" src="${img(list[0])}" alt="">
      <div class="cap">${t}<p>${sub}</p></div>
    </div>
  </div>
`;

/* ---------- vistas ---------- */
const V = {};

V.login = () => `
  <div class="login-wrap">
    <form class="login" id="lf" novalidate>
      <div class="logo-c">
        <img src="${img(IMGS.logo)}" alt="MURO" onerror="this.outerHTML='<span class=brand>MURO</span>'">
      </div>
      <h1>BIENVENIDO A MURO</h1>
      <p class="s">Inicia sesión para descubrir más ideas para ti</p>
      <div class="field">
        <input id="em" type="email" placeholder=" " autocomplete="email">
        <label for="em">Correo electrónico</label>
      </div>
      <div class="field">
        <input id="pw" type="password" placeholder=" " autocomplete="current-password">
        <label for="pw">Contraseña</label>
        <button type="button" class="eye" id="eye" aria-label="Ver contraseña">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2a1250" stroke-width="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
      </div>
      <a href="#/login" class="forgot">¿Olvidaste la contraseña?</a>
      <button class="btn" type="submit">Iniciar sesión</button>
      <button type="button" class="alt" data-go="perfil">
        <svg viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/>
          <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.200.8-4.700l-7.900-6.100C.9 16.500 0 20.100 0 24s.9 7.500 2.600 10.800l7.900-6.100z"/>
          <path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.500-5.800c-2.100 1.400-4.800 2.300-8.400 2.300-6.300 0-11.600-4.100-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/>
        </svg>
        <span>Continuar con Google</span>
      </button>
      <button type="button" class="alt" data-go="perfil">
        <svg viewBox="0 0 24 24" fill="none" stroke="#555" stroke-width="2">
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
          <path d="M14 14h3v3h-3zM20 14v1M14 20h1M19 19h2v2"/>
        </svg>
        <span>Continuar con código QR</span>
      </button>
      <p class="new">¿Eres nuevo en Muro? <a href="#/login">Únete gratis</a></p>
    </form>
  </div>
`;

V.perfil = () => {
  const c = [
    ['Para aplicar en muros', 30], ['Con', 26], ['Tags', 10], ['Tags', 67], ['Wildstyle', 45],
    ['Tags', 12], ['Para el sketchbook', 9], ['Saturados y locos', 5], ['Tags', 28], ['Tags', 38]
  ];
  return header('') + `
    <div class="prof">
      <img src="${img(IMGS.avatar)}" alt="Avatar de perfil">
      <div>
        <h1>_Mat0.o | <span>_mat0.o</span></h1>
        <small>8 seguidores</small><small>Siguiendo a 123</small>
        <div class="btns">
          <button class="btn">Editar perfil</button>
          <button class="btn" id="share">Compartir perfil</button>
        </div>
      </div>
    </div>
    <p class="bio">Me gusta probar cosas nuevas :P</p>
    <div class="tabs"><button>Creados</button><button class="on">Guardados</button></div>
    <div class="cols">
      ${c.map(([t, n], i) => `
        <a class="col" href="#/estilos">
          <div class="m">${IMGS.coleccionesPerfil[i].map(f => `<img src="${img(f)}" alt="${t}">`).join('')}</div>
          <b>${t}</b><small>${n} imágenes</small>
        </a>
      `).join('')}
    </div>
  `;
};

V.inicio = D =>
  header('inicio') +
  hero('<h2>Las ideas también <em>pintan paredes.</em></h2>', IMGS.inicioHero) + `
    <h3 class="sec-t">Próximos Eventos</h3>
    <div class="evs">
      ${D.proximos.map(e => `
        <a class="ev" href="#/agenda">
          <div class="d"><small>${e.mes}</small><b>${e.dia}</b></div>
          <div class="t"><b>${e.titulo}</b>${e.sub}<br><small>${e.lugar}</small></div>
        </a>
      `).join('')}
    </div>
    <h3 class="sec-t">Galería destacada</h3>
    <div class="gal">
      ${IMGS.galeriaInicio.map((f, i) => `<a href="#/detalle"><img src="${img(f)}" alt="Galería ${i + 1}"></a>`).join('')}
    </div>
  `;

const detalle = (a, t, tags, au, ds, autorFoto, fotos, cm) =>
  header(a) + `
    <div class="det">
      <div>
        <div class="big">
          <img id="mainimg" src="${img(fotos[0])}" alt="${t}">
          <button class="arr" onclick="history.back()">‹</button>
          <button class="lk" id="like">♥</button>
        </div>
        <div class="thumbs" id="thumbs">
          ${fotos.map((f, i) => `<img src="${img(f)}" class="${i == 0 ? 'on' : ''}" alt="${t} ${i + 1}">`).join('')}
        </div>
      </div>
      <div class="info">
        <h1>${t}</h1>
        <div class="tags">${tags.map(x => `<span class="chip">${x}</span>`).join('')}</div>
        <a class="who" href="#/artista"><img src="${img(autorFoto)}" alt="${au}">${au}</a>
        <div class="glass">${ds}</div>
      </div>
    </div>
  ` + comments(cm);

V.detalle = () => detalle(
  'inicio',
  'Entre formas y colores',
  ['Bubble Letters', 'Color blocking'],
  'Deko',
  'Una composición de letras redondeadas que combina colores vibrantes, contornos definidos y formas superpuestas. La pieza explora el uso del volumen y el contraste para conseguir una composición llamativa y dinámica.',
  IMGS.detalleAutor,
  IMGS.detalleFotos,
  COMS
);

V.estilos = () => header('estilos') + `
  <div class="chips">${['Stencil', 'Bubble Letters', 'Block Letters', 'Wildstyle', 'Throw-up'].map(c => `<button class="chip">${c}</button>`).join('')}</div>
  <div class="mas">
    ${IMGS.estilosGrid.map((f, i) => `
      <a href="#/estilo">
        <img src="${img(f)}" alt="Estilo ${i + 1}" style="aspect-ratio:${[1, 1.2, .85, 1.1, .75][i % 5]};object-fit:cover">
        <small>usuario${i + 1}</small>
      </a>
    `).join('')}
  </div>
`;

V.estilo = () => detalle(
  'estilos',
  'Explosión de letras y color',
  ['Wildstyle', 'Graffiti lettering'],
  'Etsy',
  'Una composición de letras graffiti que combina tonos rosados, rojos y azules con detalles amarillos. Sus trazos superpuestos, contornos oscuros y efectos de volumen crean una pieza llamativa que transmite movimiento, energía y creatividad.',
  IMGS.estiloAutor,
  IMGS.estiloFotos,
  COMS2
);

V.artista = () => {
  const n = ['Alfabeto Graffiti', 'Tags alternativos', 'Anger is a poison', 'Deardof', 'Concurso de formas', 'B&N practica'];
  return header('estilos') + `
    <div class="art">
      <div><img src="${img(IMGS.artistaAvatar)}" alt="Etsy">Etsy</div>
      <button class="btn" id="seguir">Seguir</button>
    </div>
    ${hero('', IMGS.artistaHero, '').replace('<div class="cap"><p></p></div>', '')}
    <div class="chips">${['Stencil', 'Block letters', 'Throw-up'].map(c => `<span class="chip">${c}</span>`).join('')}</div>
    <div class="pg">
      ${IMGS.artistaGrid.map((f, i) => `
        <a href="#/estilo">
          <img src="${img(f)}" alt="${n[i % 6]}">
          <span class="h" data-like>♥</span><b>${n[i % 6]}</b><small>Etsy</small>
        </a>
      `).join('')}
    </div>
  `;
};

const EX = [
  ['Trazos y control', 'De la línea al zigzag: afina tu pulso.', ['Dominio del trazo', 'Líneas afiladas', 'Trazos explosivos', 'Pulso urbano']],
  ['Cajas y cuadrículas', 'Usa la cuadrícula para dar forma y volumen.', ['Letras angulares', 'Trazo Wildstyle', 'Cajas con geometría', 'Bloques en perspectiva']],
  ['Stencil', 'Aprende a hacer stencil desde cero.', ['Plantilla de letras', 'Pulso callejero', 'Control del muro', 'Ritmo de trazos']],
  ['Ondas, puentes y arcos', 'Recorre curvas y arcos sin perder el ritmo.', ['Arcos conectados', 'Conexiones fluidas', 'Curvas entre letras', 'Ritmo en movimiento']],
  ['Extensiones y giros', 'Alarga tus trazos y atrévete con giros.', ['Extensiones extremas', 'Remates afilados', 'Giros explosivos', 'Colas dinámicas']],
  ['Sombras, 3D y dirección de luz', 'Elige de dónde viene la luz y dale de cuerpo.', ['Conoce los colores', 'Degradado básico', 'Sombras y volumen', 'Luces y efectos']]
];

V.ejercicios = () =>
  header('ejercicios') +
  hero('<h2>Ejercicios que puedes <em>intentar</em></h2>', IMGS.ejerciciosHero, '') +
  EX.map((s, i) => `
    <div class="exs">
      <h3>${s[0]}</h3><p>${s[1]}</p>
      <div class="ex4">
        ${s[2].map((t, j) => `
          <a class="exc" href="#/ejercicio">
            <div class="i"><img class="car" data-car="ex${i + 1}-${j + 1}a.png,ex${i + 1}-${j + 1}b.png" src="${img(`ex${i + 1}-${j + 1}a.png`)}" alt="${t}"></div>
            <b>${t}</b>
          </a>
        `).join('')}
      </div>
    </div>
  `).join('');

const P = [
  ['Diseña e imprime la plantilla', ['Abre Microsoft Word desde una computadora.', 'Selecciona el tipo de letra que deseas utilizar.', 'Ajusta el tamaño de las letras para que ocupen el espacio deseado.', 'Cambia el color del contorno para ahorrar tinta y utilizar letras huecas.', 'Ajusta la orientación de la hoja e imprime el diseño.']],
  ['Prepara y pega la plantilla', ['Recorta las letras, eliminando el papel sobrante.', 'Coloca las letras sobre una cartulina.', 'Alinea los bordes inferiores del papel con los de la cartulina para mantenerlo recto.', 'Aplica pegamento en toda la superficie de las letras, no solamente en los bordes.', 'Presiona bien el papel para evitar que se levante.', 'Deja secar el pegamento durante unos minutos.']],
  ['Recorta y finaliza el stencil', ['Recorta cuidadosamente el interior y los contornos de las letras.', 'Retira los fragmentos de papel y cartulina sobrantes.', 'Comprueba que todas las aberturas estén limpias y bien definidas.']],
  ['Prueba el stencil', ['Recorta cuidadosamente el interior y los contornos de las letras.', 'Retira los fragmentos de papel y cartulina sobrantes.', 'Comprueba que todas las aberturas estén limpias y bien definidas.']]
];

V.ejercicio = () => header('ejercicios') + `
  <h1 style="font-size:36px;margin-bottom:14px">Detalles del ejercicio</h1>
  <div class="vid"><div class="in" id="vid"><img src="${img(IMGS.ejercicioVideoPoster)}" alt="Video del ejercicio"><div class="play">▶</div></div></div>
  <h2 class="pasos">Pasos</h2>
  ${P.map((p, i) => `
    <div class="paso">
      <div class="im"><img src="${img(IMGS.ejercicioPasos[i])}" alt="${p[0]}"><h3>${p[0]}</h3></div>
      <ol>${p[1].map((t, k) => `<li><b>Paso ${k + 1}:</b> ${t}</li>`).join('')}</ol>
    </div>
  `).join('')}
` + comments([
  ['Yuuji', '05/11/2026', 'Muy útil! Nunca había pensado en crear mis propias plantillas con materiales tan sencillos.'],
  ['Keiyan', '06/11/2026', 'Me gustó lo fácil que es el proceso. Es una buena forma de personalizar mis letras.'],
  ['Atzeh', '07/11/2026', '¡Excelente tutorial! Ahora puedo hacer mis propios stencils sin gastar demasiado.']
]);

V.agenda = D => {
  const f = [1, 2, 3].map(n => D.eventos.filter(e => e.fila == n));
  return header('agenda') + `
    <div class="ag">
      <div class="mes">Noviembre</div>
      <div class="rows">
        ${f.map(r => `
          <div>${r.map(e => (e.col ? `<span class="sp"></span>`.repeat(e.col - 1) : '') + `
            <a class="ec" href="${ROOT}pages/evento.html?id=${e.id}">
              <h4>${e.titulo}</h4><small>${e.n}</small><small>${e.lugar}</small>
              <div class="dd">${e.dia}</div><div class="mm">${e.mes} ${e.anio}<br>${e.hora}</div>
            </a>
          `).join('')}</div>
        `).join('')}
      </div>
    </div>
  `;
};

const MAT = [
  ['Aerosoles', 'Pintura en spray para realizar trazos y rellenos', 30],
  ['Marcadores', 'Ideales para practicar lettering, realizar bocetos y trabajar detalles,', 15],
  ['Boquillas', 'Permiten controlar el ancho, la presión y el tipo de trazo', 25],
  ['Sketchbook', 'Ejercicios y construcción de letras.', 15],
  ['Raspadores', 'Rellenar letras, realizar fondos, contornos', 20],
  ['Tiralineas', 'Para dar un mejor acabado a tu proceso', 10]
];

V.materiales = () => header('materiales') +
  hero('<h2 style="font-size:40px">Lo más recomendado</h2>', IMGS.materialesHero, 'Conoce los materiales del graffiti, descubre para qué sirve cada uno y encuentra alternativas para comenzar sin gastar demasiado.') + `
    <div class="cat">
      <h1>Catálogo</h1>
      <div class="cg">
        ${MAT.map((m, i) => `
          <a class="mc" href="#/material">
            <img src="${img(IMGS.materialesCatalogo[i])}" alt="${m[0]}">
            <div class="r"><b>${m[0]}</b><span class="pr">${m[2]} bs</span></div>
            <small>${m[1]}</small>
          </a>
        `).join('')}
      </div>
    </div>
  `;

V.material = () => header('materiales') + `
  <div class="mdet">
    <div class="pim"><img id="mainimg" src="${img(IMGS.materialFotos[0])}" alt="Uni POSCA PC-5M"></div>
    <div>
      <h1>Uni POSCA PC-5M <sup>40 bs</sup></h1>
      <div class="glass" style="padding:10px 16px;margin:14px 0">
        <span class="u">Uso</span>
        <ul>
          <li>Dibujar y delinear letras.</li>
          <li>Aplicar colores y pequeños degradados.</li>
          <li>Trabajar detalles, contornos y efectos en ilustraciones.</li>
        </ul>
      </div>
      <h3>Descripción</h3>
      <div class="glass">Marcador de pintura acrílica de alta cobertura, diseñado para trabajar sobre diferentes superficies como papel, madera, piedra y lienzo. Su formato permite controlar los trazos con facilidad, por lo que resulta útil para practicar lettering, realizar bocetos y experimentar con combinaciones de colores.</div>
    </div>
  </div>
  <div class="mth" id="thumbs">${IMGS.materialFotos.map((f, i) => `<img src="${img(f)}" class="${i == 0 ? 'on' : ''}" alt="Vista ${i + 1}">`).join('')}</div>
  <h2 class="sh">Productos Similares</h2>
  <div class="sim">
    ${['MTN Acrylic Marker 2', 'Uni Paint Marker PX-30', 'Molotow ONE4ALL 227HS', 'Molotow ONE4ALL Acrylic Marker'].map((t, i) => `<a href="#/material"><img src="${img(IMGS.materialSimilares[i])}" alt="${t}">${t}</a>`).join('')}
  </div>
`;

/* ---------- hidratación específica para evento.html ---------- */
function hydrateEvento(D) {
  const id = +new URLSearchParams(location.search).get('id') || 2;
  let e = D.eventos.find(x => x.id == id);
  if (!e || !e.heading) e = D.eventos.find(x => x.id == 2);
  if (!e) return;

  $('#ev-banner').src = img(e.banner);
  $('#ev-titulo').textContent = e.titulo;
  $('#ev-subtitulo').textContent = e.subtitulo;
  $('#ev-heading').textContent = e.heading;
  $('#ev-desc').textContent = e.descripcion;
  $('#ev-fecha').textContent = e.fecha;
  $('#ev-horario').textContent = e.horario;
  $('#ev-nota').textContent = e.nota;
  $('#ev-materiales').textContent = e.materiales;
  $('#ev-foto').src = img(e.foto);

  $('#ev-talleristas').innerHTML = e.talleristas.map(t => `
    <div class="tl">
      <img src="${img(t.foto)}" alt="${t.nombre}">
      <div><b>${t.nombre}</b><small>${t.rol}</small></div>
    </div>
  `).join('');

  $('#ev-ubi-foto').src = img(e.ubicacion.foto);
  $('#ev-ubi-titulo').textContent = e.ubicacion.titulo;
  $('#ev-ubi-detalle').textContent = e.ubicacion.detalle;
}

/* ---------- comportamiento ---------- */
const timers = [];

function carousels() {
  timers.splice(0).forEach(clearInterval);
  $$('[data-car]').forEach((el, k) => {
    const l = el.dataset.car.split(',');
    if (l.length < 2) return;
    let i = 0;
    timers.push(setInterval(() => {
      el.style.opacity = 0;
      setTimeout(() => {
        i = (i + 1) % l.length;
        el.src = img(l[i]);
        el.classList.remove('noimg');
        el.style.opacity = 1;
      }, 500);
    }, 3500 + k * 300));
  });
}

function thumbs() {
  const t = $('#thumbs'), m = $('#mainimg');
  if (!t || !m) return;
  const L = $$('img', t);
  let i = 0;
  const set = n => {
    i = n;
    m.style.opacity = 0;
    setTimeout(() => {
      m.src = L[i].src;
      m.classList.remove('noimg');
      m.style.opacity = 1;
    }, 300);
    L.forEach((x, k) => x.classList.toggle('on', k == i));
  };
  L.forEach((x, k) => x.onclick = () => set(k));
  timers.push(setInterval(() => set((i + 1) % L.length), 4000));
}

function bind() {
  const lf = $('#lf');
  if (lf) {
    const em = $('#em'), pw = $('#pw');
    $('#eye').onclick = () => pw.type = pw.type == 'password' ? 'text' : 'password';
    lf.onsubmit = e => {
      e.preventDefault();
      let ok = true;
      [[em, /^\S+@\S+\.\S+$/.test(em.value)], [pw, pw.value.length >= 4]].forEach(([f, v]) => {
        f.parentNode.classList.remove('err');
        void f.offsetWidth;
        if (!v) { f.parentNode.classList.add('err'); ok = false; }
      });
      if (ok) location.hash = '#/perfil';
    };
    $$('[data-go]').forEach(b => b.onclick = () => location.hash = '#/' + b.dataset.go);
  }

  const lk = $('#like');
  if (lk) lk.onclick = () => lk.classList.toggle('off');

  $$('[data-like]').forEach(h => h.onclick = e => {
    e.preventDefault();
    h.style.color = h.style.color ? '' : '#999';
  });

  const sg = $('#seguir');
  if (sg) sg.onclick = () => {
    const on = sg.textContent == 'Seguir';
    sg.textContent = on ? 'Siguiendo' : 'Seguir';
  };

  const sh = $('#share');
  if (sh) sh.onclick = () => {
    navigator.clipboard?.writeText(location.href);
    sh.textContent = '¡Enlace copiado!';
    setTimeout(() => sh.textContent = 'Compartir perfil', 1600);
  };

  $$('.tabs button').forEach(b => b.onclick = () => {
    $$('.tabs button').forEach(x => x.classList.toggle('on', x == b));
  });

  const v = $('#vid');
  if (v) v.onclick = () => {
    v.innerHTML = `<video src="${img(IMGS.ejercicioVideo)}" controls autoplay></video>`;
  };

  carousels();
  thumbs();
}

async function render() {
  const D = await loadData().catch(() => DEFAULT_DATA);

  if (ROOT) {
    document.body.style.setProperty('--bg', BGS.evento);
    hydrateEvento(D);
    return;
  }

  const app = $('#app');
  let r = location.hash.replace('#/', '').split('?')[0] || 'login';
  if (!V[r]) r = 'login';
  document.body.style.setProperty('--bg', BGS[r]);
  app.innerHTML = V[r](D);
  app.style.animation = 'none';
  void app.offsetWidth;
  app.style.animation = '';
  scrollTo(0, 0);
  bind();
}

addEventListener('hashchange', render);
render();