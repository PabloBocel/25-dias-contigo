import { CONFIG, DIAS_ADVIENTO, MENSAJES_BLOQUEO } from "./datos.js";

const CLAVES = {
  abiertos: "adviento_abiertos_v1",
  usados: "adviento_vales_usados_v1",
  rasca10: "adviento_rasca_10_v1",
  juegos: "adviento_juegos_ganados_v1",
  ruleta15: "adviento_ruleta_15_v1"
};

const ROTACIONES = [-1.8, 1.4, -0.9, 1.7, -1.3, 0.8, -1.6, 1.2];

const estado = {
  abiertos: cargarLista(CLAVES.abiertos),
  usados: cargarLista(CLAVES.usados),
  juegosGanados: cargarLista(CLAVES.juegos),
  rascaDescubierto: localStorage.getItem(CLAVES.rasca10) === "1",
  ruletaIndice: cargarNumero(CLAVES.ruleta15),
  modoPrueba: false,
  desbloqueoTotal: false,
  diaActualModal: null,
  timerToast: null,
  limpiarJuegoActivo: null
};

const dom = {
  barraPrueba: document.getElementById("barraPrueba"),
  btnToggleDesbloqueo: document.getElementById("btnToggleDesbloqueo"),
  btnReiniciarProgreso: document.getElementById("btnReiniciarProgreso"),
  etiquetaAnios: document.getElementById("etiquetaAnios"),
  tituloPrincipal: document.getElementById("tituloPrincipal"),
  subtituloPrincipal: document.getElementById("subtituloPrincipal"),
  firmaPie: document.getElementById("firmaPie"),
  textoProgreso: document.getElementById("textoProgreso"),
  contadorVales: document.getElementById("contadorVales"),
  cuadriculaSobres: document.getElementById("cuadriculaSobres"),
  toastAviso: document.getElementById("toastAviso"),
  modalDia: document.getElementById("modalDia"),
  modalTarjeta: document.getElementById("modalTarjeta"),
  btnCerrarModal: document.getElementById("btnCerrarModal"),
  modalEtiquetaDia: document.getElementById("modalEtiquetaDia"),
  modalInsigniaEspecial: document.getElementById("modalInsigniaEspecial"),
  modalTitulo: document.getElementById("modalTitulo"),
  seccionJuego: document.getElementById("seccionJuego"),
  seccionContadorAmor: document.getElementById("seccionContadorAmor"),
  marcoPolaroid: document.getElementById("marcoPolaroid"),
  imagenDia: document.getElementById("imagenDia"),
  ilustracionFallback: document.getElementById("ilustracionFallback"),
  pieFoto: document.getElementById("pieFoto"),
  bloqueCarta: document.getElementById("bloqueCarta"),
  textoCarta: document.getElementById("textoCarta"),
  bloqueCancion: document.getElementById("bloqueCancion"),
  cancionLetra: document.getElementById("cancionLetra"),
  cancionAutor: document.getElementById("cancionAutor"),
  bloqueSpotify: document.getElementById("bloqueSpotify"),
  seccionExtra: document.getElementById("seccionExtra"),
  firmaCarta: document.getElementById("firmaCarta"),
  seccionRasca: document.getElementById("seccionRasca"),
  canvasRasca: document.getElementById("canvasRasca"),
  rascaTitulo: document.getElementById("rascaTitulo"),
  rascaDetalle: document.getElementById("rascaDetalle"),
  rascaIndicacion: document.getElementById("rascaIndicacion"),
  seccionVale: document.getElementById("seccionVale"),
  ticketTipo: document.getElementById("ticketTipo"),
  ticketEstado: document.getElementById("ticketEstado"),
  valeTitulo: document.getElementById("valeTitulo"),
  valeDetalle: document.getElementById("valeDetalle"),
  btnWhatsAppVale: document.getElementById("btnWhatsAppVale"),
  btnMarcarUsado: document.getElementById("btnMarcarUsado"),
  btnAbrirBilletera: document.getElementById("btnAbrirBilletera"),
  modalBilletera: document.getElementById("modalBilletera"),
  btnCerrarBilletera: document.getElementById("btnCerrarBilletera"),
  listaValesBilletera: document.getElementById("listaValesBilletera"),
  canvasParticulas: document.getElementById("canvasParticulas"),
  canvasConfeti: document.getElementById("canvasConfeti")
};

function cargarLista(clave) {
  try {
    const bruto = localStorage.getItem(clave);
    const parsed = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function cargarNumero(clave) {
  const bruto = localStorage.getItem(clave);
  if (bruto === null) return null;
  const n = Number(bruto);
  return Number.isInteger(n) ? n : null;
}

function guardarLista(clave, lista) {
  localStorage.setItem(clave, JSON.stringify(lista));
}

async function cargarConfigPrivada() {
  try {
    const mod = await import("./config-privada.js");
    if (mod && mod.PRIVADO && mod.PRIVADO.telefonoWhatsApp) {
      CONFIG.telefonoWhatsApp = mod.PRIVADO.telefonoWhatsApp;
    }
  } catch {
    // Archivo privado opcional ausente en despliegues publicos
  }
}

function calcularDiasJuntos(fechaObjetivo = new Date()) {
  const [anio, mes, dia] = CONFIG.fechaBaseDias.split("-").map(Number);
  const baseUtc = Date.UTC(anio, mes - 1, dia);
  const objUtc = Date.UTC(
    fechaObjetivo.getFullYear(),
    fechaObjetivo.getMonth(),
    fechaObjetivo.getDate()
  );
  const diffDias = Math.round((objUtc - baseUtc) / 86400000);
  return Math.max(CONFIG.diasEnFechaBase, CONFIG.diasEnFechaBase + diffDias);
}

function detectarModoPrueba() {
  const host = window.location.hostname;
  return (
    host === "localhost" ||
    host === "127.0.0.1" ||
    window.location.protocol === "file:"
  );
}

function estaDiaDisponible(dia) {
  if (!CONFIG.bloquearPorFecha || estado.desbloqueoTotal) {
    return true;
  }
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const mes = ahora.getMonth();
  const fecha = ahora.getDate();

  if (anio > CONFIG.anioObjetivo) return true;
  if (anio < CONFIG.anioObjetivo) return false;
  if (mes > CONFIG.mesObjetivo) return true;
  if (mes < CONFIG.mesObjetivo) return false;
  return fecha >= dia;
}

function construirEnlaceWhatsApp(mensaje) {
  const texto = encodeURIComponent(mensaje);
  const tel = (CONFIG.telefonoWhatsApp || "").replace(/\D/g, "");
  return tel ? `https://wa.me/${tel}?text=${texto}` : `https://wa.me/?text=${texto}`;
}

function obtenerValeDeDia(item) {
  if (item.subtipoJuego === "ruleta" && Array.isArray(item.ruletaOpciones)) {
    if (estado.ruletaIndice !== null && item.ruletaOpciones[estado.ruletaIndice]) {
      return item.ruletaOpciones[estado.ruletaIndice];
    }
    return null;
  }
  return item.vale || null;
}

function obtenerValesDesbloqueados() {
  return DIAS_ADVIENTO.filter((item) => {
    if (!estado.abiertos.includes(item.dia)) return false;
    if (item.tipo === "rasca" && !estado.rascaDescubierto) return false;
    if (item.tipo === "juego" && !estado.juegosGanados.includes(item.dia)) return false;
    return Boolean(obtenerValeDeDia(item));
  });
}

function obtenerEtiquetaInsignia(item) {
  if (item.tipo === "izabal") return "Edición Izabal";
  if (item.tipo === "juego") return "Minijuego";
  if (item.tipo === "rasca") return "Sorpresa";
  if (item.tipo === "navidad") return "Navidad";
  return "";
}

function renderizarEncabezado() {
  const diasHoy = calcularDiasJuntos();
  dom.etiquetaAnios.textContent = `${diasHoy} días caminando juntos`;
  dom.tituloPrincipal.textContent = CONFIG.tituloPrincipal;
  dom.subtituloPrincipal.textContent = CONFIG.subtituloPrincipal;
  dom.firmaPie.textContent = CONFIG.firmaPorDefecto;

  const totalAbiertos = estado.abiertos.length;
  dom.textoProgreso.textContent = `Has abierto ${totalAbiertos} de ${DIAS_ADVIENTO.length} sobres`;
  dom.contadorVales.textContent = String(obtenerValesDesbloqueados().length);
}

function renderizarCuadricula() {
  dom.cuadriculaSobres.innerHTML = "";

  DIAS_ADVIENTO.forEach((item, indice) => {
    const disponible = estaDiaDisponible(item.dia);
    const abierto = estado.abiertos.includes(item.dia);
    const rotacion = ROTACIONES[indice % ROTACIONES.length];

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = `sobre-tarjeta sobre-${item.temaSobre} ${abierto ? "abierto" : ""} ${!disponible ? "bloqueado" : ""}`;
    boton.style.setProperty("--rotacion", `${rotacion}deg`);
    boton.setAttribute("aria-label", `Sobre del día ${item.dia} de diciembre`);

    const insignia = obtenerEtiquetaInsignia(item);
    let textoEstado = "Toca para abrir";
    if (!disponible) {
      textoEstado = `Se abre el ${item.dia} dic`;
    } else if (abierto) {
      textoEstado = item.tipo === "juego" ? "Juego listo" : "Recuerdo abierto";
    }

    const iconoEstado = !disponible
      ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M8 11V8a4 4 0 118 0v3" stroke="currentColor" stroke-width="1.8"/></svg>`
      : abierto
      ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
      : `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true"><path d="M12 3l2.2 4.6L19 8.4l-3.5 3.4.8 4.9L12 14.4l-4.3 2.3.8-4.9L5 8.4l4.8-.8L12 3z" stroke="currentColor" stroke-width="1.6"/></svg>`;

    boton.innerHTML = `
      <span class="washi-sobre" aria-hidden="true"></span>
      <div class="sobre-cabecera">
        <span class="sobre-mes">Diciembre</span>
        ${insignia ? `<span class="sobre-insignia">${insignia}</span>` : ""}
      </div>
      <div class="sello-cera" aria-hidden="true">${item.dia}</div>
      <div class="sobre-pie">
        <span class="sobre-estado-texto">${textoEstado}</span>
        ${iconoEstado}
      </div>
    `;

    boton.addEventListener("click", () => {
      if (!estaDiaDisponible(item.dia)) {
        boton.classList.remove("sacudida");
        void boton.offsetWidth;
        boton.classList.add("sacudida");
        const mensaje = MENSAJES_BLOQUEO[Math.floor(Math.random() * MENSAJES_BLOQUEO.length)];
        mostrarToast(mensaje);
        return;
      }
      abrirModalDia(item);
    });

    dom.cuadriculaSobres.appendChild(boton);
  });
}

function mostrarToast(texto) {
  dom.toastAviso.textContent = texto;
  dom.toastAviso.classList.add("visible");
  clearTimeout(estado.timerToast);
  estado.timerToast = setTimeout(() => {
    dom.toastAviso.classList.remove("visible");
  }, 2900);
}

function crearSvgFallback(item) {
  if (item.tipo === "izabal") {
    return `
      <div>
        <svg viewBox="0 0 120 84" width="110" height="78" fill="none" aria-hidden="true">
          <circle cx="88" cy="24" r="11" fill="#e6b85c" opacity="0.85"/>
          <path d="M16 62c14-10 26-10 40 0s26 10 48 0" stroke="#0f4c45" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M22 72c14-7 26-7 40 0s24 7 38 0" stroke="#1e7d74" stroke-width="2" stroke-linecap="round"/>
          <path d="M35 58V34m0 0c-9-6-17-4-22 2 8 1 15 3 22-2zm0 0c9-8 18-6 24 0-8 1-16 3-24 0zm0 0c-4-10 2-18 10-21-1 8-4 15-10 21z" stroke="#0f4c45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <p style="margin:6px 0 0;font-size:0.86rem;font-weight:600;">Recuerdo de Izabal</p>
      </div>
    `;
  }

  return `
    <div>
      <svg viewBox="0 0 120 84" width="104" height="72" fill="none" aria-hidden="true">
        <path d="M60 68V26" stroke="#244735" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M60 54c-14 0-23-9-23-20 12 0 21 7 23 20z" fill="#6e9277" opacity="0.65"/>
        <path d="M60 44c14 0 23-9 23-20-12 0-21 7-23 20z" fill="#4d7358" opacity="0.75"/>
        <path d="M60 32c-10-4-15-13-12-21 9 3 14 11 12 21z" fill="#cfa85b" opacity="0.8"/>
        <circle cx="34" cy="22" r="2.2" fill="#cfa85b"/>
        <circle cx="88" cy="54" r="2.4" fill="#cfa85b"/>
      </svg>
      <p style="margin:6px 0 0;font-size:0.86rem;font-weight:600;">${item.pieFoto}</p>
    </div>
  `;
}

function cargarImagenDia(item) {
  dom.imagenDia.classList.add("oculto");
  dom.ilustracionFallback.classList.remove("oculto");
  dom.ilustracionFallback.innerHTML = crearSvgFallback(item);

  if (!item.foto) {
    return;
  }

  const imgPrueba = new Image();
  imgPrueba.onload = () => {
    if (estado.diaActualModal && estado.diaActualModal.dia === item.dia) {
      dom.imagenDia.src = item.foto;
      dom.imagenDia.alt = item.pieFoto;
      dom.imagenDia.classList.remove("oculto");
      dom.ilustracionFallback.classList.add("oculto");
    }
  };
  imgPrueba.src = item.foto;
}

function renderizarContadorAmor(item) {
  if (item.subtipoEspecial !== "contador") {
    dom.seccionContadorAmor.classList.add("oculto");
    dom.seccionContadorAmor.innerHTML = "";
    return;
  }
  const fechaDia = new Date(CONFIG.anioObjetivo, CONFIG.mesObjetivo, item.dia);
  const dias = calcularDiasJuntos(fechaDia);
  const semanas = Math.floor(dias / 7);
  const paraMil = Math.max(0, 1000 - dias);

  dom.seccionContadorAmor.classList.remove("oculto");
  dom.seccionContadorAmor.innerHTML = `
    <p style="margin:0;font-size:0.84rem;color:#cfe0d2;">Cuenta exacta de nuestro camino</p>
    <div class="contador-grid">
      <div class="contador-celda">
        <span class="contador-num">${dias}</span>
        <span class="contador-txt">Días juntos</span>
      </div>
      <div class="contador-celda">
        <span class="contador-num">${semanas}</span>
        <span class="contador-txt">Semanas contigo</span>
      </div>
      <div class="contador-celda">
        <span class="contador-num">${paraMil}</span>
        <span class="contador-txt">Para los mil días</span>
      </div>
    </div>
  `;
}

function extraerIdSpotify(valor) {
  if (!valor) return "";
  const coincidencia = String(valor).match(/track\/([a-zA-Z0-9]+)/);
  if (coincidencia) return coincidencia[1];
  return /^[a-zA-Z0-9]{15,30}$/.test(String(valor).trim()) ? String(valor).trim() : "";
}

function renderizarSpotify(item) {
  const trackId = extraerIdSpotify(item.spotifyUrl || item.spotifyTrackId);
  if (!trackId) {
    dom.bloqueSpotify.innerHTML = "";
    dom.bloqueSpotify.classList.add("oculto");
    return;
  }
  dom.bloqueSpotify.classList.remove("oculto");
  dom.bloqueSpotify.innerHTML = `
    <iframe
      title="Canción de Spotify"
      src="https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
    ></iframe>
  `;
}

function mostrarContenidoPostJuego(item, mostrar) {
  if (mostrar) {
    const ocultarPolaroidNormal = !item.foto || item.subtipoEspecial === "polaroidFlip";
    dom.marcoPolaroid.classList.toggle("oculto", ocultarPolaroidNormal);
    dom.bloqueCarta.classList.remove("oculto");
    renderizarSpotify(item);
    const vale = obtenerValeDeDia(item);
    dom.seccionVale.classList.toggle("oculto", !vale);
    if (vale) actualizarVistaValeModal(item, vale);
  } else {
    dom.marcoPolaroid.classList.add("oculto");
    dom.bloqueCarta.classList.add("oculto");
    dom.bloqueSpotify.innerHTML = "";
    dom.bloqueSpotify.classList.add("oculto");
    dom.seccionVale.classList.add("oculto");
  }
}

function marcarJuegoCompletado(item) {
  if (!estado.juegosGanados.includes(item.dia)) {
    estado.juegosGanados.push(item.dia);
    guardarLista(CLAVES.juegos, estado.juegosGanados);
  }
  lanzarConfeti();
  mostrarContenidoPostJuego(item, true);
  renderizarEncabezado();
  renderizarCuadricula();
}

function limpiarJuegoActual() {
  if (typeof estado.limpiarJuegoActivo === "function") {
    estado.limpiarJuegoActivo();
    estado.limpiarJuegoActivo = null;
  }
}

function iniciarJuegoModal(item, forzarReinicio = false) {
  limpiarJuegoActual();
  const yaGanado = !forzarReinicio && estado.juegosGanados.includes(item.dia);

  if (!item.subtipoJuego) {
    dom.seccionJuego.classList.add("oculto");
    dom.seccionJuego.innerHTML = "";
    mostrarContenidoPostJuego(item, true);
    return;
  }

  dom.seccionJuego.classList.remove("oculto");
  dom.seccionJuego.innerHTML = "";

  if (yaGanado) {
    mostrarContenidoPostJuego(item, true);
    dom.seccionJuego.innerHTML = `
      <p class="juego-instruccion">Ya completaste la dinámica de hoy</p>
      <div class="btn-juego-centro">
        <button id="btnRepetirJuego" class="btn-juego-accion" type="button">Jugar otra vez</button>
      </div>
    `;
    dom.seccionJuego.querySelector("#btnRepetirJuego").addEventListener("click", () => {
      iniciarJuegoModal(item, true);
    });
    return;
  }

  mostrarContenidoPostJuego(item, false);

  switch (item.subtipoJuego) {
    case "puzzle":
      montarPuzzle(item);
      break;
    case "memoria":
      montarMemoria(item);
      break;
    case "frasco":
      montarFrasco(item);
      break;
    case "revelar":
      montarCuartoOscuro(item);
      break;
    case "ruleta":
      montarRuleta(item);
      break;
    case "trivia":
      montarTrivia(item);
      break;
    case "sello":
      montarSelloIzabal(item);
      break;
    case "atrapa":
      montarAtrapaCorazones(item);
      break;
    case "deseos":
      montarTarjetasDeseos(item);
      break;
    case "vela":
      montarVelaNochebuena(item);
      break;
    case "receta":
      montarReceta(item);
      break;
    case "estrellas":
      montarEstrellas(item);
      break;
    default:
      mostrarContenidoPostJuego(item, true);
  }
}

function montarPuzzle(item) {
  let piezas = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  do {
    piezas.sort(() => Math.random() - 0.5);
  } while (piezas.every((v, i) => v === i));

  let seleccionada = null;
  let movimientos = 0;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="juego-estado-barra">
      <span>Armando foto</span>
      <span id="puzzleMovs">Movimientos: 0</span>
    </div>
    <div id="puzzleGrid" class="puzzle-grid"></div>
  `;

  const grid = dom.seccionJuego.querySelector("#puzzleGrid");
  const txtMovs = dom.seccionJuego.querySelector("#puzzleMovs");

  const dibujar = () => {
    grid.innerHTML = "";
    piezas.forEach((valorReal, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `puzzle-pieza ${seleccionada === idx ? "seleccionada" : ""}`;
      const fila = Math.floor(valorReal / 3);
      const col = valorReal % 3;
      btn.style.backgroundImage = `url("${item.fotoJuego}")`;
      btn.style.backgroundPosition = `${col * 50}% ${fila * 50}%`;
      btn.setAttribute("aria-label", `Pieza ${idx + 1}`);

      btn.addEventListener("click", () => {
        if (seleccionada === null) {
          seleccionada = idx;
          dibujar();
          return;
        }
        if (seleccionada === idx) {
          seleccionada = null;
          dibujar();
          return;
        }
        const temp = piezas[seleccionada];
        piezas[seleccionada] = piezas[idx];
        piezas[idx] = temp;
        seleccionada = null;
        movimientos += 1;
        txtMovs.textContent = `Movimientos: ${movimientos}`;
        dibujar();

        if (piezas.every((v, i) => v === i)) {
          dom.seccionJuego.querySelector(".juego-instruccion").textContent = "Foto armada a la perfección";
          marcarJuegoCompletado(item);
        }
      });
      grid.appendChild(btn);
    });
  };

  dibujar();
}

function montarMemoria(item) {
  const mazo = [...item.fotosMemoria, ...item.fotosMemoria]
    .map((foto, i) => ({ id: i, foto }))
    .sort(() => Math.random() - 0.5);

  let abiertas = [];
  let encontradas = 0;
  let bloqueado = false;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="juego-estado-barra">
      <span>Parejas encontradas</span>
      <span id="memoriaScore">0 de ${item.fotosMemoria.length}</span>
    </div>
    <div id="memoriaGrid" class="memoria-grid"></div>
  `;

  const grid = dom.seccionJuego.querySelector("#memoriaGrid");
  const score = dom.seccionJuego.querySelector("#memoriaScore");

  mazo.forEach((carta, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "memoria-carta";
    btn.innerHTML = `
      <div class="memoria-carta-inner">
        <div class="memoria-cara memoria-frente">✦</div>
        <div class="memoria-cara memoria-dorso"><img src="${carta.foto}" alt="Recuerdo"></div>
      </div>
    `;

    btn.addEventListener("click", () => {
      if (bloqueado || btn.classList.contains("volteada") || btn.classList.contains("encontrada")) {
        return;
      }
      btn.classList.add("volteada");
      abiertas.push({ btn, carta, idx });

      if (abiertas.length === 2) {
        const [a, b] = abiertas;
        if (a.carta.foto === b.carta.foto) {
          a.btn.classList.add("encontrada");
          b.btn.classList.add("encontrada");
          abiertas = [];
          encontradas += 1;
          score.textContent = `${encontradas} de ${item.fotosMemoria.length}`;
          if (encontradas === item.fotosMemoria.length) {
            dom.seccionJuego.querySelector(".juego-instruccion").textContent = "Todas las parejas encontradas";
            marcarJuegoCompletado(item);
          }
        } else {
          bloqueado = true;
          setTimeout(() => {
            a.btn.classList.remove("volteada");
            b.btn.classList.remove("volteada");
            abiertas = [];
            bloqueado = false;
          }, 720);
        }
      }
    });

    grid.appendChild(btn);
  });
}

function montarFrasco(item) {
  let sacadas = 0;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="frasco-caja">
      <button id="btnFrasco" class="frasco-btn" type="button" aria-label="Sacar papelito del frasco">
        <svg viewBox="0 0 120 135" width="110" height="124" fill="none" aria-hidden="true">
          <rect x="34" y="10" width="52" height="14" rx="4" fill="#b5893a"/>
          <path d="M30 28h60l8 16v70a14 14 0 01-14 14H36a14 14 0 01-14-14V44l8-16z" fill="#d9eadc" stroke="#244735" stroke-width="3"/>
          <rect x="38" y="64" width="44" height="32" rx="6" fill="#fcfaf4" stroke="#6e9277" stroke-width="1.6"/>
          <text x="60" y="84" text-anchor="middle" fill="#244735" font-size="12" font-family="Caveat, cursive" font-weight="700">Tócame</text>
        </svg>
      </button>
      <div id="frascoNotas" class="frasco-notas"></div>
    </div>
  `;

  const btn = dom.seccionJuego.querySelector("#btnFrasco");
  const cont = dom.seccionJuego.querySelector("#frascoNotas");

  btn.addEventListener("click", () => {
    if (sacadas >= item.frascoNotas.length) return;
    const p = document.createElement("div");
    p.className = "frasco-nota";
    p.textContent = item.frascoNotas[sacadas];
    cont.appendChild(p);
    sacadas += 1;

    if (sacadas === item.frascoNotas.length) {
      btn.disabled = true;
      btn.style.opacity = "0.7";
      marcarJuegoCompletado(item);
    }
  });
}

function montarCuartoOscuro(item) {
  let toques = 0;
  const total = 7;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="juego-estado-barra">
      <span>Revelando película</span>
      <span id="revelarConteo">0 de ${total}</span>
    </div>
    <div class="revelar-escena">
      <img id="revelarImg" src="${item.foto}" alt="Foto revelándose">
      <button id="btnDestello" class="revelar-destello" type="button" aria-label="Tocar destello para revelar"></button>
    </div>
  `;

  const img = dom.seccionJuego.querySelector("#revelarImg");
  const btn = dom.seccionJuego.querySelector("#btnDestello");
  const conteo = dom.seccionJuego.querySelector("#revelarConteo");

  const actualizarFiltro = () => {
    const progreso = toques / total;
    const blurPx = (1 - progreso) * 18;
    const brillo = 0.45 + progreso * 0.55;
    img.style.filter = `blur(${blurPx.toFixed(1)}px) brightness(${brillo.toFixed(2)})`;
    btn.style.left = `${22 + Math.random() * 56}%`;
    btn.style.top = `${22 + Math.random() * 56}%`;
  };

  actualizarFiltro();

  btn.addEventListener("click", () => {
    toques += 1;
    conteo.textContent = `${toques} de ${total}`;
    actualizarFiltro();
    if (toques >= total) {
      btn.classList.add("oculto");
      marcarJuegoCompletado(item);
    }
  });
}

function montarRuleta(item) {
  let girando = false;
  let anguloActual = 0;
  const colores = ["#214231", "#5e846a", "#4d5d3b", "#1e7d74"];

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="ruleta-leyenda">
      ${item.ruletaOpciones
        .map(
          (op, i) => `
          <div class="ruleta-leyenda-item">
            <span class="ruleta-color" style="background:${colores[i]}"></span>
            <span>${op.titulo.replace("Vale por ", "")}</span>
          </div>`
        )
        .join("")}
    </div>
    <div class="ruleta-contenedor">
      <div class="ruleta-puntero" aria-hidden="true"></div>
      <div id="ruletaDisco" class="ruleta-disco">
        <div class="ruleta-centro">Gira</div>
      </div>
    </div>
    <div class="btn-juego-centro">
      <button id="btnGirarRuleta" class="btn-juego-accion btn-juego-dorado" type="button">Girar ruleta</button>
    </div>
  `;

  const disco = dom.seccionJuego.querySelector("#ruletaDisco");
  const btn = dom.seccionJuego.querySelector("#btnGirarRuleta");

  btn.addEventListener("click", () => {
    if (girando) return;
    girando = true;
    btn.disabled = true;

    const elegido = Math.floor(Math.random() * item.ruletaOpciones.length);
    const centroSector = elegido * 90 + 45;
    const giroObjetivo = 360 * 5 + (360 - centroSector);
    anguloActual += giroObjetivo;
    disco.style.transform = `rotate(${anguloActual}deg)`;

    setTimeout(() => {
      estado.ruletaIndice = elegido;
      localStorage.setItem(CLAVES.ruleta15, String(elegido));
      girando = false;
      marcarJuegoCompletado(item);
    }, 3300);
  });
}

function montarTrivia(item) {
  let paso = 0;

  const dibujarPregunta = () => {
    const q = item.triviaPreguntas[paso];
    dom.seccionJuego.innerHTML = `
      <p class="juego-instruccion">${item.instruccionJuego}</p>
      <div class="juego-estado-barra">
        <span>Pregunta ${paso + 1} de ${item.triviaPreguntas.length}</span>
      </div>
      <div class="trivia-caja">
        <p class="trivia-pregunta">${q.pregunta}</p>
        ${q.opciones
          .map(
            (op, idx) => `<button class="trivia-opcion" type="button" data-idx="${idx}">${op}</button>`
          )
          .join("")}
      </div>
    `;

    dom.seccionJuego.querySelectorAll(".trivia-opcion").forEach((btn) => {
      btn.addEventListener("click", () => {
        const elegida = Number(btn.dataset.idx);
        if (elegida === q.correcta) {
          btn.classList.add("correcta");
          setTimeout(() => {
            paso += 1;
            if (paso >= item.triviaPreguntas.length) {
              dom.seccionJuego.querySelector(".juego-instruccion").textContent = "Todas correctas";
              marcarJuegoCompletado(item);
            } else {
              dibujarPregunta();
            }
          }, 420);
        } else {
          btn.classList.add("incorrecta");
          mostrarToast("Casi, intenta con otra respuesta");
        }
      });
    });
  };

  dibujarPregunta();
}

function montarSelloIzabal(item) {
  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="pasaporte-tarjeta">
      <div id="selloIzabal" class="sello-izabal">
        <span style="font-size:0.78rem;font-weight:700;letter-spacing:0.12em;">IZABAL</span>
        <strong style="font-size:1.35rem;">2026</strong>
        <span style="font-size:0.76rem;">Juntos</span>
      </div>
      <div class="btn-juego-centro">
        <button id="btnEstamparSello" class="btn-juego-accion btn-juego-dorado" type="button">
          Estampar pasaporte
        </button>
      </div>
    </div>
  `;

  const sello = dom.seccionJuego.querySelector("#selloIzabal");
  const btn = dom.seccionJuego.querySelector("#btnEstamparSello");

  btn.addEventListener("click", () => {
    sello.classList.add("estampado");
    btn.disabled = true;
    setTimeout(() => {
      marcarJuegoCompletado(item);
    }, 550);
  });
}

function montarAtrapaCorazones(item) {
  const meta = 10;
  let atrapados = 0;
  let animId = null;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="juego-estado-barra">
      <span>Toca los corazones que caen</span>
      <span id="atrapaScore">0 de ${meta}</span>
    </div>
    <canvas id="canvasAtrapa" class="canvas-juego-atrapa"></canvas>
  `;

  const canvas = dom.seccionJuego.querySelector("#canvasAtrapa");
  const score = dom.seccionJuego.querySelector("#atrapaScore");
  const ctx = canvas.getContext("2d");
  canvas.width = 340;
  canvas.height = 250;

  const corazones = Array.from({ length: 6 }, (_, i) => ({
    x: 40 + i * 52,
    y: -30 - Math.random() * 180,
    vy: 1.45 + Math.random() * 1.15,
    r: 18,
    dorado: i % 2 === 0
  }));

  const dibujarCorazon = (x, y, tam, color) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, tam * 0.35);
    ctx.bezierCurveTo(-tam * 0.6, -tam * 0.25, -tam, tam * 0.3, 0, tam * 0.9);
    ctx.bezierCurveTo(tam, tam * 0.3, tam * 0.6, -tam * 0.25, 0, tam * 0.35);
    ctx.fill();
    ctx.restore();
  };

  const cuadro = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const c of corazones) {
      c.y += c.vy;
      if (c.y > canvas.height + 24) {
        c.y = -24;
        c.x = 28 + Math.random() * (canvas.width - 56);
      }
      dibujarCorazon(c.x, c.y, 18, c.dorado ? "#e6b85c" : "#8fb399");
    }
    animId = requestAnimationFrame(cuadro);
  };
  cuadro();

  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const py = ((e.clientY - rect.top) / rect.height) * canvas.height;

    for (const c of corazones) {
      const dist = Math.hypot(px - c.x, py - (c.y + 8));
      if (dist <= 30) {
        c.y = -30;
        c.x = 28 + Math.random() * (canvas.width - 56);
        atrapados += 1;
        score.textContent = `${atrapados} de ${meta}`;
        if (atrapados >= meta) {
          cancelAnimationFrame(animId);
          marcarJuegoCompletado(item);
        }
        break;
      }
    }
  });

  estado.limpiarJuegoActivo = () => cancelAnimationFrame(animId);
}

function montarTarjetasDeseos(item) {
  let volteadas = 0;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div id="deseosGrid" class="deseos-grid"></div>
  `;

  const grid = dom.seccionJuego.querySelector("#deseosGrid");
  item.deseosLista.forEach((d) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "deseo-tarjeta";
    btn.textContent = d.frente;
    btn.addEventListener("click", () => {
      if (btn.classList.contains("abierta")) return;
      btn.classList.add("abierta");
      btn.textContent = d.reverso;
      volteadas += 1;
      if (volteadas === item.deseosLista.length) {
        marcarJuegoCompletado(item);
      }
    });
    grid.appendChild(btn);
  });
}

function montarVelaNochebuena(item) {
  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="vela-caja">
      <button id="btnVela" class="vela-btn" type="button" aria-label="Encender vela de Nochebuena">
        <svg viewBox="0 0 100 130" width="96" height="124" fill="none" aria-hidden="true">
          <ellipse cx="50" cy="116" rx="30" ry="7" fill="#b5893a"/>
          <rect x="36" y="54" width="28" height="60" rx="5" fill="#fcfaf4" stroke="#6e9277" stroke-width="2"/>
          <path d="M50 46V54" stroke="#1c2b22" stroke-width="2.2"/>
          <path id="llamaVela" class="llama-vela" d="M50 18c8 10 10 18 6 24a8 8 0 01-12 0c-4-6-2-14 6-24z" fill="#e6b85c"/>
        </svg>
      </button>
    </div>
  `;

  const btn = dom.seccionJuego.querySelector("#btnVela");
  const llama = dom.seccionJuego.querySelector("#llamaVela");

  btn.addEventListener("click", () => {
    llama.classList.add("encendida");
    btn.disabled = true;
    setTimeout(() => {
      marcarJuegoCompletado(item);
    }, 650);
  });
}

function montarReceta(item) {
  let marcados = 0;
  const total = item.recetaIngredientes.length;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div class="juego-estado-barra">
      <span>Marca todos los ingredientes</span>
      <span id="recetaConteo">0 de ${total} marcados</span>
    </div>
    <div class="receta-progreso-barra" aria-hidden="true">
      <div id="recetaProgresoRelleno" class="receta-progreso-relleno"></div>
    </div>
    <div id="recetaLista" class="receta-lista"></div>
    <div id="recetaEscenaMezcla" class="receta-escena-mezcla" aria-live="polite">
      <div class="receta-chispas" aria-hidden="true">
        <span>✦</span><span>♥</span><span>✦</span>
      </div>
      <svg class="receta-bowl-svg" viewBox="0 0 96 68" width="84" height="60" fill="none" aria-hidden="true">
        <path d="M56 12L44 36" stroke="#b5893a" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M16 32h64c0 17-13 28-32 28S16 49 16 32z" fill="#37644b" stroke="#1c2b22" stroke-width="2.2"/>
        <path d="M22 32h52" stroke="#cfa85b" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
      <p id="recetaEstadoTexto" class="receta-estado-texto">Te faltan ${total} ingredientes</p>
    </div>
  `;

  const lista = dom.seccionJuego.querySelector("#recetaLista");
  const conteo = dom.seccionJuego.querySelector("#recetaConteo");
  const relleno = dom.seccionJuego.querySelector("#recetaProgresoRelleno");
  const escena = dom.seccionJuego.querySelector("#recetaEscenaMezcla");
  const estadoTxt = dom.seccionJuego.querySelector("#recetaEstadoTexto");

  item.recetaIngredientes.forEach((texto) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "receta-item";
    btn.innerHTML = `
      <span class="receta-check" aria-hidden="true"></span>
      <span>${texto}</span>
    `;
    btn.addEventListener("click", () => {
      if (btn.classList.contains("marcado")) return;
      btn.classList.add("marcado");
      btn.querySelector(".receta-check").textContent = "✓";
      marcados += 1;
      conteo.textContent = `${marcados} de ${total} marcados`;
      relleno.style.width = `${Math.round((marcados / total) * 100)}%`;

      escena.classList.remove("salto");
      void escena.offsetWidth;
      escena.classList.add("salto");

      const faltan = total - marcados;
      if (faltan > 0) {
        estadoTxt.textContent = faltan === 1 ? "Falta solo 1 ingrediente más" : `Te faltan ${faltan} ingredientes`;
      } else {
        dom.seccionJuego.querySelector(".juego-instruccion").textContent = "Mezclando los 4 ingredientes";
        estadoTxt.textContent = "Mezclando todo con mucho amor";
        escena.classList.remove("salto");
        escena.classList.add("mezclando");
        setTimeout(() => {
          escena.classList.remove("mezclando");
          dom.seccionJuego.querySelector(".juego-instruccion").textContent = "Receta lista con mucho cariño";
          marcarJuegoCompletado(item);
        }, 1150);
      }
    });
    lista.appendChild(btn);
  });
}

function montarEstrellas(item) {
  const puntos = [
    { num: 1, x: 50, y: 36 },
    { num: 2, x: 75, y: 24 },
    { num: 3, x: 82, y: 54 },
    { num: 4, x: 50, y: 84 },
    { num: 5, x: 18, y: 54 }
  ];
  let siguiente = 1;

  dom.seccionJuego.innerHTML = `
    <p class="juego-instruccion">${item.instruccionJuego}</p>
    <div id="cieloEstrellas" class="cielo-estrellas">
      <svg id="cieloSvg" class="cielo-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
    </div>
  `;

  const cielo = dom.seccionJuego.querySelector("#cieloEstrellas");
  const svg = dom.seccionJuego.querySelector("#cieloSvg");

  const agregarLinea = (p1, p2) => {
    const linea = document.createElementNS("http://www.w3.org/2000/svg", "line");
    linea.setAttribute("x1", String(p1.x));
    linea.setAttribute("y1", String(p1.y));
    linea.setAttribute("x2", String(p2.x));
    linea.setAttribute("y2", String(p2.y));
    linea.setAttribute("stroke", "#e6b85c");
    linea.setAttribute("stroke-width", "1.6");
    linea.setAttribute("stroke-linecap", "round");
    svg.appendChild(linea);
  };

  puntos.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "estrella-btn";
    btn.style.left = `${p.x}%`;
    btn.style.top = `${p.y}%`;
    btn.textContent = String(p.num);
    btn.setAttribute("aria-label", `Estrella ${p.num}`);

    btn.addEventListener("click", () => {
      if (p.num < siguiente) return;
      if (p.num !== siguiente) {
        mostrarToast("Sigue el orden del 1 al 5");
        return;
      }
      btn.classList.add("iluminada");
      if (siguiente > 1) {
        agregarLinea(puntos[siguiente - 2], p);
      }
      if (siguiente === puntos.length) {
        agregarLinea(p, { x: 25, y: 24 });
        agregarLinea({ x: 25, y: 24 }, puntos[0]);
        dom.seccionJuego.querySelector(".juego-instruccion").textContent = "Corazón encendido";
        setTimeout(() => marcarJuegoCompletado(item), 550);
      }
      siguiente += 1;
    });

    cielo.appendChild(btn);
  });
}

function renderizarExtrasEspeciales(item) {
  dom.seccionExtra.innerHTML = "";
  dom.seccionExtra.classList.add("oculto");

  if (item.subtipoEspecial === "polaroidFlip") {
    dom.marcoPolaroid.classList.add("oculto");
    dom.seccionJuego.classList.remove("oculto");
    dom.seccionJuego.innerHTML = `
      <div id="flipEnvoltorio" class="flip-envoltorio">
        <div class="flip-escena">
          <div id="flipTarjeta" class="flip-tarjeta" role="button" tabindex="0" aria-label="Voltear foto para ver nota secreta">
            <div class="flip-cara">
              <span class="washi-tape washi-izq" aria-hidden="true"></span>
              <span class="washi-tape washi-der" aria-hidden="true"></span>
              <div class="contenedor-foto">
                <img class="imagen-dia" src="${item.foto}" alt="${item.pieFoto}">
              </div>
              <p class="pie-foto">${item.pieFoto}</p>
            </div>
            <div class="flip-cara flip-reverso">
              <p class="flip-nota">${item.notaAtras}</p>
              <p class="flip-pista">Toca otra vez para regresar a la foto</p>
            </div>
          </div>
        </div>
        <div class="flecha-doodle" aria-hidden="true">
          <p class="flecha-doodle-texto">Dale vuelta a la imagen</p>
          <svg viewBox="0 0 88 54" width="84" height="52" fill="none">
            <path d="M74 10C58 4 38 14 14 34" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 2"/>
            <path d="M24 22L12 35L28 38" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    `;

    const envoltorio = dom.seccionJuego.querySelector("#flipEnvoltorio");
    const tarjeta = dom.seccionJuego.querySelector("#flipTarjeta");
    const alternarFlip = () => {
      tarjeta.classList.toggle("volteada");
      envoltorio.classList.toggle("volteada");
    };
    tarjeta.addEventListener("click", alternarFlip);
    tarjeta.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        alternarFlip();
      }
    });

    let nivel = 25;
    dom.seccionExtra.classList.remove("oculto");
    dom.seccionExtra.innerHTML = `
      <p class="juego-instruccion" style="margin-bottom:4px;">Medidor de confianza para salir raros en fotos</p>
      <div class="juego-estado-barra" style="justify-content:center;margin-bottom:0;">
        <span id="medidorTexto">25 por ciento</span>
      </div>
      <div class="medidor-barra-fondo">
        <div id="medidorRelleno" class="medidor-barra-relleno"></div>
      </div>
      <div class="btn-juego-centro" style="margin-top:0;">
        <button id="btnSubirMedidor" class="btn-juego-accion btn-juego-dorado" type="button">Subir confianza</button>
      </div>
    `;

    const txt = dom.seccionExtra.querySelector("#medidorTexto");
    const barra = dom.seccionExtra.querySelector("#medidorRelleno");
    const btnMed = dom.seccionExtra.querySelector("#btnSubirMedidor");

    btnMed.addEventListener("click", () => {
      if (nivel < 100) {
        nivel += 25;
        txt.textContent = `${nivel} por ciento`;
        barra.style.width = `${nivel}%`;
      } else {
        nivel = 1000;
        txt.textContent = "1000 por ciento, confianza infinita";
        barra.style.width = "100%";
        btnMed.disabled = true;
        btnMed.textContent = "Nivel máximo alcanzado";
        lanzarConfeti();
      }
    });
    return;
  }

  if (item.subtipoEspecial === "buzon") {
    dom.seccionExtra.classList.remove("oculto");
    dom.seccionExtra.innerHTML = `
      <h3 class="buzon-titulo">${item.buzonPregunta}</h3>
      <div id="buzonChips" class="buzon-chips">
        ${item.buzonOpciones
          .map((op) => `<button class="buzon-chip" type="button">${op}</button>`)
          .join("")}
      </div>
      <input id="buzonInput" class="buzon-input" type="text" placeholder="O escribe tu antojo aquí">
      <div class="btn-juego-centro" style="margin-top:0;">
        <a id="btnEnviarBuzon" class="btn-juego-accion btn-juego-dorado" style="text-decoration:none;width:100%;" href="#" target="_blank" rel="noopener noreferrer">
          Mandar respuesta por WhatsApp
        </a>
      </div>
    `;

    const input = dom.seccionExtra.querySelector("#buzonInput");
    const btnWa = dom.seccionExtra.querySelector("#btnEnviarBuzon");
    const chips = dom.seccionExtra.querySelectorAll(".buzon-chip");

    const actualizarEnlace = () => {
      const texto = input.value.trim() || "algo rico que escojamos juntos";
      btnWa.href = construirEnlaceWhatsApp(`Amor, para la próxima vez quiero que cocinemos ${texto}`);
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("activo"));
        chip.classList.add("activo");
        input.value = chip.textContent;
        actualizarEnlace();
      });
    });

    input.addEventListener("input", () => {
      chips.forEach((c) => c.classList.remove("activo"));
      actualizarEnlace();
    });

    actualizarEnlace();
  }
}

function abrirModalDia(item) {
  const eraNuevo = !estado.abiertos.includes(item.dia);
  if (eraNuevo) {
    estado.abiertos.push(item.dia);
    guardarLista(CLAVES.abiertos, estado.abiertos);
  }

  estado.diaActualModal = item;
  dom.modalTarjeta.classList.remove("tema-izabal", "tema-navidad");
  if (item.tipo === "izabal") dom.modalTarjeta.classList.add("tema-izabal");
  if (item.tipo === "navidad") dom.modalTarjeta.classList.add("tema-navidad");

  dom.modalEtiquetaDia.textContent = `Día ${item.dia} de diciembre`;
  const insignia = obtenerEtiquetaInsignia(item);
  if (insignia) {
    dom.modalInsigniaEspecial.textContent = insignia;
    dom.modalInsigniaEspecial.classList.remove("oculto");
  } else {
    dom.modalInsigniaEspecial.classList.add("oculto");
  }

  dom.modalTitulo.textContent = item.titulo;
  dom.pieFoto.textContent = item.pieFoto;
  dom.textoCarta.textContent = item.carta;
  if (item.cancion) {
    dom.cancionLetra.textContent = item.cancion.letra;
    dom.cancionAutor.textContent = item.cancion.autor;
    dom.bloqueCancion.classList.remove("oculto");
  } else {
    dom.bloqueCancion.classList.add("oculto");
  }
  dom.firmaCarta.textContent = item.firma || CONFIG.firmaPorDefecto;
  dom.marcoPolaroid.classList.remove("inclinada");

  cargarImagenDia(item);
  renderizarContadorAmor(item);

  if (item.tipo === "rasca") {
    dom.seccionJuego.classList.add("oculto");
    dom.seccionJuego.innerHTML = "";
    dom.marcoPolaroid.classList.remove("oculto");
    dom.bloqueCarta.classList.remove("oculto");
    renderizarSpotify(item);
    dom.seccionRasca.classList.remove("oculto");
    dom.rascaTitulo.textContent = item.vale.titulo;
    dom.rascaDetalle.textContent = item.vale.detalle;

    if (estado.rascaDescubierto) {
      dom.canvasRasca.classList.add("descubierto");
      dom.rascaIndicacion.classList.add("oculto");
      dom.seccionVale.classList.remove("oculto");
      actualizarVistaValeModal(item, item.vale);
    } else {
      dom.canvasRasca.classList.remove("descubierto");
      dom.rascaIndicacion.classList.remove("oculto");
      dom.seccionVale.classList.add("oculto");
    }
  } else {
    dom.seccionRasca.classList.add("oculto");
    iniciarJuegoModal(item, false);
  }

  renderizarExtrasEspeciales(item);

  dom.modalDia.hidden = false;
  document.body.classList.add("modal-abierto");

  if (item.tipo === "rasca" && !estado.rascaDescubierto) {
    requestAnimationFrame(() => inicializarRasca(item));
  }

  if (item.tipo === "navidad" && eraNuevo) {
    lanzarConfeti();
  }

  renderizarEncabezado();
  renderizarCuadricula();
}

function actualizarVistaValeModal(item, vale) {
  if (!vale) {
    dom.seccionVale.classList.add("oculto");
    return;
  }
  const usado = estado.usados.includes(item.dia);
  dom.ticketTipo.textContent = item.tipo === "navidad" ? "Regalo de Navidad" : "Vale especial";
  dom.ticketEstado.textContent = usado ? "Canjeado" : "Disponible";
  dom.ticketEstado.classList.toggle("usado", usado);
  dom.valeTitulo.textContent = vale.titulo;
  dom.valeDetalle.textContent = vale.detalle;
  dom.btnWhatsAppVale.href = construirEnlaceWhatsApp(vale.mensajeWhatsApp);
  dom.btnMarcarUsado.textContent = usado ? "Marcar como disponible" : "Marcar como usado";
}

function alternarEstadoVale(dia) {
  if (estado.usados.includes(dia)) {
    estado.usados = estado.usados.filter((d) => d !== dia);
  } else {
    estado.usados.push(dia);
  }
  guardarLista(CLAVES.usados, estado.usados);
  if (estado.diaActualModal && estado.diaActualModal.dia === dia) {
    actualizarVistaValeModal(estado.diaActualModal, obtenerValeDeDia(estado.diaActualModal));
  }
  if (!dom.modalBilletera.hidden) {
    renderizarBilletera();
  }
}

function inicializarRasca(item) {
  const canvas = dom.canvasRasca;
  const marco = canvas.parentElement;
  const rect = marco.getBoundingClientRect();
  const ancho = Math.max(260, Math.floor(rect.width));
  const alto = Math.max(168, Math.floor(rect.height));

  canvas.width = ancho;
  canvas.height = alto;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const gradiente = ctx.createLinearGradient(0, 0, ancho, alto);
  gradiente.addColorStop(0, "#d7b46a");
  gradiente.addColorStop(0.5, "#b78b3c");
  gradiente.addColorStop(1, "#8d6723");
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, ancho, alto);

  ctx.fillStyle = "rgba(255, 250, 236, 0.22)";
  for (let i = 0; i < 45; i++) {
    const x = (i * 47) % ancho;
    const y = (i * 29) % alto;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#fff9ec";
  ctx.font = "600 18px 'Cormorant Garamond', Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Sorpresa escondida del día 10", ancho / 2, alto / 2 - 4);

  let raspando = false;
  let trazos = 0;

  const obtenerPosicion = (evento) => {
    const caja = canvas.getBoundingClientRect();
    const punto = evento.touches ? evento.touches[0] : evento;
    return {
      x: ((punto.clientX - caja.left) / caja.width) * canvas.width,
      y: ((punto.clientY - caja.top) / caja.height) * canvas.height
    };
  };

  const rasparEn = (x, y) => {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    trazos += 1;
    if (trazos % 6 === 0) {
      verificarProgresoRasca(ctx, ancho, alto, item);
    }
  };

  canvas.onpointerdown = (e) => {
    raspando = true;
    const pos = obtenerPosicion(e);
    rasparEn(pos.x, pos.y);
  };

  canvas.onpointermove = (e) => {
    if (!raspando) return;
    const pos = obtenerPosicion(e);
    rasparEn(pos.x, pos.y);
  };

  window.addEventListener("pointerup", () => {
    raspando = false;
  });
}

function verificarProgresoRasca(ctx, ancho, alto, item) {
  if (estado.rascaDescubierto) return;
  const pixeles = ctx.getImageData(0, 0, ancho, alto).data;
  let transparentes = 0;
  let muestra = 0;
  for (let i = 3; i < pixeles.length; i += 32) {
    muestra += 1;
    if (pixeles[i] < 128) transparentes += 1;
  }

  if (transparentes / muestra >= 0.42) {
    estado.rascaDescubierto = true;
    localStorage.setItem(CLAVES.rasca10, "1");
    dom.canvasRasca.classList.add("descubierto");
    dom.rascaIndicacion.classList.add("oculto");
    dom.seccionVale.classList.remove("oculto");
    actualizarVistaValeModal(item, item.vale);
    renderizarEncabezado();
    lanzarConfeti();
  }
}

function cerrarModalDia() {
  limpiarJuegoActual();
  dom.seccionExtra.innerHTML = "";
  dom.seccionExtra.classList.add("oculto");
  dom.bloqueSpotify.innerHTML = "";
  dom.bloqueSpotify.classList.add("oculto");
  dom.modalDia.hidden = true;
  if (dom.modalBilletera.hidden) {
    document.body.classList.remove("modal-abierto");
  }
}

function renderizarBilletera() {
  const desbloqueados = obtenerValesDesbloqueados();

  if (desbloqueados.length === 0) {
    dom.listaValesBilletera.innerHTML = `
      <div class="billetera-vacia">
        Todavía no has guardado vales. Abre tus sobres o completa los juegos para coleccionarlos.
      </div>
    `;
    return;
  }

  dom.listaValesBilletera.innerHTML = "";
  desbloqueados.forEach((item) => {
    const vale = obtenerValeDeDia(item);
    if (!vale) return;
    const usado = estado.usados.includes(item.dia);
    const tarjeta = document.createElement("article");
    tarjeta.className = `item-billetera ${usado ? "usado" : ""}`;
    tarjeta.innerHTML = `
      <div class="item-billetera-top">
        <span>Día ${item.dia} de diciembre</span>
        <span>${usado ? "Canjeado" : "Disponible"}</span>
      </div>
      <h3>${vale.titulo}</h3>
      <p>${vale.detalle}</p>
      <div class="item-billetera-acciones">
        <a class="btn-mini-wa" href="${construirEnlaceWhatsApp(vale.mensajeWhatsApp)}" target="_blank" rel="noopener noreferrer">
          Canjear por WhatsApp
        </a>
        <button class="btn-mini-estado" type="button">
          ${usado ? "Volver a disponible" : "Marcar como usado"}
        </button>
      </div>
    `;

    tarjeta.querySelector(".btn-mini-estado").addEventListener("click", () => {
      alternarEstadoVale(item.dia);
    });

    dom.listaValesBilletera.appendChild(tarjeta);
  });
}

function abrirBilletera() {
  renderizarBilletera();
  dom.modalBilletera.hidden = false;
  document.body.classList.add("modal-abierto");
}

function cerrarBilletera() {
  dom.modalBilletera.hidden = true;
  if (dom.modalDia.hidden) {
    document.body.classList.remove("modal-abierto");
  }
}

function iniciarParticulasFondo() {
  const canvas = dom.canvasParticulas;
  const ctx = canvas.getContext("2d");
  let ancho = 0;
  let alto = 0;

  const particulas = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.1 + Math.random() * 2.2,
    vy: 0.00018 + Math.random() * 0.00032,
    vx: (Math.random() - 0.5) * 0.00018,
    alpha: 0.25 + Math.random() * 0.45,
    dorada: Math.random() > 0.45
  }));

  const redimensionar = () => {
    ancho = canvas.width = window.innerWidth;
    alto = canvas.height = window.innerHeight;
  };
  redimensionar();
  window.addEventListener("resize", redimensionar);

  const animar = () => {
    ctx.clearRect(0, 0, ancho, alto);
    for (const p of particulas) {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y > 1.05) p.y = -0.05;
      if (p.x > 1.05) p.x = -0.05;
      if (p.x < -0.05) p.x = 1.05;

      ctx.beginPath();
      ctx.arc(p.x * ancho, p.y * alto, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.dorada
        ? `rgba(207, 168, 91, ${p.alpha})`
        : `rgba(207, 224, 210, ${p.alpha * 0.7})`;
      ctx.fill();
    }
    requestAnimationFrame(animar);
  };
  animar();
}

function lanzarConfeti() {
  const canvas = dom.canvasConfeti;
  const ctx = canvas.getContext("2d");
  const ancho = (canvas.width = window.innerWidth);
  const alto = (canvas.height = window.innerHeight);

  const colores = ["#cfa85b", "#8fb399", "#fcfaf4", "#1e7d74", "#e6b85c"];
  const piezas = Array.from({ length: 90 }, () => ({
    x: ancho * (0.2 + Math.random() * 0.6),
    y: alto * 0.28,
    vx: (Math.random() - 0.5) * 9,
    vy: -4 - Math.random() * 7,
    g: 0.22 + Math.random() * 0.12,
    tam: 5 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    color: colores[Math.floor(Math.random() * colores.length)],
    vida: 1
  }));

  const cuadro = () => {
    ctx.clearRect(0, 0, ancho, alto);
    let activas = false;
    for (const p of piezas) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.rot += p.vrot;
      p.vida -= 0.008;
      if (p.vida > 0 && p.y < alto + 30) {
        activas = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.vida);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.tam / 2, -p.tam / 4, p.tam, p.tam * 0.6);
        ctx.restore();
      }
    }
    if (activas) {
      requestAnimationFrame(cuadro);
    } else {
      ctx.clearRect(0, 0, ancho, alto);
    }
  };
  cuadro();
}

function configurarEventos() {
  dom.btnCerrarModal.addEventListener("click", cerrarModalDia);
  dom.modalDia.addEventListener("click", (e) => {
    if (e.target === dom.modalDia) cerrarModalDia();
  });

  dom.btnAbrirBilletera.addEventListener("click", abrirBilletera);
  dom.btnCerrarBilletera.addEventListener("click", cerrarBilletera);
  dom.modalBilletera.addEventListener("click", (e) => {
    if (e.target === dom.modalBilletera) cerrarBilletera();
  });

  dom.marcoPolaroid.addEventListener("click", () => {
    dom.marcoPolaroid.classList.toggle("inclinada");
  });

  dom.btnMarcarUsado.addEventListener("click", () => {
    if (estado.diaActualModal) {
      alternarEstadoVale(estado.diaActualModal.dia);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      cerrarModalDia();
      cerrarBilletera();
    }
  });

  if (estado.modoPrueba) {
    dom.barraPrueba.classList.remove("oculto");
    dom.btnToggleDesbloqueo.addEventListener("click", () => {
      estado.desbloqueoTotal = !estado.desbloqueoTotal;
      dom.btnToggleDesbloqueo.textContent = estado.desbloqueoTotal
        ? "Volver a bloqueo por fecha real"
        : "Desbloquear los 25 sobres";
      renderizarCuadricula();
    });

    dom.btnReiniciarProgreso.addEventListener("click", () => {
      estado.abiertos = [];
      estado.usados = [];
      estado.juegosGanados = [];
      estado.rascaDescubierto = false;
      estado.ruletaIndice = null;
      localStorage.removeItem(CLAVES.abiertos);
      localStorage.removeItem(CLAVES.usados);
      localStorage.removeItem(CLAVES.juegos);
      localStorage.removeItem(CLAVES.rasca10);
      localStorage.removeItem(CLAVES.ruleta15);
      renderizarEncabezado();
      renderizarCuadricula();
      mostrarToast("Progreso reiniciado para probar desde cero");
    });
  }
}

async function iniciar() {
  await cargarConfigPrivada();
  estado.modoPrueba = detectarModoPrueba();
  renderizarEncabezado();
  renderizarCuadricula();
  configurarEventos();
  iniciarParticulasFondo();
}

iniciar();
