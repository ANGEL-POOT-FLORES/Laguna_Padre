const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Referencias de la interfaz
const btnMenuMovil = document.getElementById("btn-menu-movil");
const menuNavegacion = document.getElementById("menu-navegacion");
const botonesNav = document.querySelectorAll(".nav-btn");

const btnLupa = document.getElementById("btn-lupa");
const inputBuscador = document.getElementById("input-buscador");
const btnTema = document.getElementById("btn-tema");

const tituloSeccion = document.getElementById("titulo-seccion");
const badgeEstado = document.getElementById("badge-estado");
const contenidoSeccion = document.getElementById("contenido-seccion");
const tarjetaCreador = document.getElementById("tarjeta-creador");
const estadoTexto = document.getElementById("estado-texto");

// Contenido completo de los 7 módulos obligatorios
const seccionesInfo = {
  "Inicio": {
    badge: "Proyecto Ejido • TecNM Campus FCP",
    html: `
      <div class="faq-lista">
        <article class="faq-item">
          <h3>¿Qué es la Laguna del Padre?</h3>
          <p>Es un cuerpo de agua natural y humedal estratégico del Ejido de Felipe Carrillo Puerto, Quintana Roo. Funciona como regulador hídrico, refugio de fauna nativa y espacio comunitario de educación ambiental y recreación sustentable.</p>
        </article>
        <article class="faq-item">
          <h3>¿Por qué se llama Laguna del Padre?</h3>
          <p>Su nombre proviene de la tradición oral de los pobladores de Felipe Carrillo Puerto, quienes relatan que en sus inmediaciones solía acudir o residir un sacerdote (padre) de la comunidad, convirtiéndose en un punto de referencia histórico y cultural para las familias locales.</p>
        </article>
        <article class="faq-item">
          <h3>Objetivo del Portal Web</h3>
          <p>Impulsar el rescate ecológico, la apropiación comunitaria y el turismo de bajo impacto mediante información normativa clara, rutas de acceso y herramientas digitales de participación ciudadana.</p>
        </article>
      </div>
      <div class="acciones-fila">
        <button class="btn-accion" data-ir="Ubicación y Galería">📍 Ver Ubicación y Galería</button>
        <button class="btn-accion" style="background-color:#0284c7" data-ir="Participación Ciudadana">📝 Formularios Ciudadanos</button>
      </div>
    `
  },

  "Actividades Recreativas": {
    badge: "Módulo 1 • Uso Sustentable",
    html: `
      <p>Catálogo de actividades de bajo impacto ambiental permitidas en las zonas habilitadas de la laguna:</p>
      <div class="grid-tarjetas">
        <div class="mini-card">
          <h4>🥾 Senderismo Interpretativo</h4>
          <p>Recorridos a pie por brechas delimitadas en la selva mediana ribereña sin perturbar la vegetación nativa.</p>
          <span class="etiqueta-meta">🕒 07:00 – 11:00 hrs | Zona Norte y Sendero Perimetral</span>
        </div>
        <div class="mini-card">
          <h4>🚲 Ciclismo / Ruta BiciTec</h4>
          <p>Circuito ecológico conectado con el Campus TecNM para movilidad limpia, deporte universitario y ecoturismo.</p>
          <span class="etiqueta-meta">🕒 06:30 – 10:30 hrs | Circuito Perimetral Habilitado</span>
        </div>
        <div class="mini-card">
          <h4>🦜 Avistamiento de Aves y Flora</h4>
          <p>Observación silenciosa de garzas, martín pescador, tortugas de agua dulce, tulares y lirios acuáticos.</p>
          <span class="etiqueta-meta">🕒 06:30 – 09:00 hrs | Mirador y Orilla Este</span>
        </div>
        <div class="mini-card">
          <h4>👨‍👩‍👧‍👦 Convivencia Familiar</h4>
          <p>Espacios de descanso y educación ambiental libre de plásticos de un solo uso y sin emisiones de ruido.</p>
          <span class="etiqueta-meta">🕒 08:00 – 17:00 hrs | Área de Acceso Principal</span>
        </div>
      </div>
    `
  },

  "Políticas y Reglamentos": {
    badge: "Módulo 2 • Normas de Estancia",
    html: `
      <p>Para garantizar la seguridad de los visitantes y la conservación del humedal, toda estancia se rige por las siguientes disposiciones:</p>
      <div class="faq-lista" style="margin-top:0.75rem;">
        <article class="faq-item">
          <h3>🗑️ Cero Residuos (Prohibición de Tirar Basura)</h3>
          <p>Todo visitante debe llevarse consigo el 100% de sus residuos sólidos. Queda estrictamente prohibido arrojar plásticos, colillas, vidrio o desechos orgánicos al agua o maleza.</p>
        </article>
        <article class="faq-item">
          <h3>🚫 Restricción de Alcohol y Fogatas</h3>
          <p>Queda prohibido el ingreso y consumo de bebidas alcohólicas, sustancias nocivas, así como encender fogatas o pirotecnia que pongan en riesgo la selva circundante.</p>
        </article>
        <article class="faq-item">
          <h3>🐢 Protección a la Fauna y Flora Silvestre</h3>
          <p>No alimentar, capturar ni molestar a aves, peces o reptiles. Se prohíbe el uso de embarcaciones con motor de combustión y equipos de sonido a alto volumen.</p>
        </article>
        <article class="faq-item">
          <h3>⏰ Horarios Oficiales de Acceso</h3>
          <p>El acceso general está permitido de <strong>06:30 a 18:00 hrs</strong>. Visitas escolares o grupos mayores a 15 personas deben registrarse previamente en el módulo de solicitud.</p>
        </article>
      </div>
    `
  },

  "Educación y Normativa": {
    badge: "Módulo 3 • Marco Legal y Sustentable",
    html: `
      <p>Las acciones de rescate y cuidado de la Laguna del Padre se fundamentan en el marco jurídico ambiental vigente y acuerdos internacionales de sustentabilidad:</p>
      <div class="faq-lista" style="margin-top:0.75rem;">
        <article class="faq-item">
          <h3>⚖️ LGEEPA (Ley General del Equilibrio Ecológico y la Protección al Ambiente)</h3>
          <p>Establece la preservación y restauración del equilibrio ecológico, la prevención de la contaminación del agua (Arts. 117–121) y la participación corresponsable de la sociedad en la protección de ecosistemas acuáticos.</p>
        </article>
        <article class="faq-item">
          <h3>🏛️ Reglamento Ecológico Municipal y Bando de Buen Gobierno</h3>
          <p>Disposiciones del Municipio de Felipe Carrillo Puerto que sancionan la disposición clandestina de residuos sólidos, protegen los cuerpos de agua urbanos/ejidales y promueven la cultura cívica ambiental.</p>
        </article>
        <article class="faq-item">
          <h3>🌍 Carta de la Tierra</h3>
          <p>Principios éticos de respeto y cuidado a la comunidad de la vida, integridad ecológica y prevención de daños irreversibles como base moral para la educación de visitantes y estudiantes.</p>
        </article>
        <article class="faq-item">
          <h3>📋 Agenda 21 (Programa 21)</h3>
          <p>Enfoque de gestión local participativa ("pensar globalmente, actuar localmente") integrando al Ejido, autoridades municipales e instituciones educativas en la conservación de recursos hídricos.</p>
        </article>
      </div>
    `
  },

  "Participación Ciudadana": {
    badge: "Módulos 4, 5 y 6 • Formularios Activos",
    html: `
      <p>Selecciona la herramienta ciudadana que deseas utilizar:</p>
      <div class="tabs-formularios" id="tabs-formularios">
        <button type="button" class="tab-form-btn activo" data-form="form-grupos">1. Solicitud para Grupos</button>
        <button type="button" class="tab-form-btn" data-form="form-incidencias">2. Reporte de Incidencias</button>
        <button type="button" class="tab-form-btn" data-form="form-ideas">3. Buzón de Ideas y Mejoras</button>
      </div>

      <!-- FORMULARIO 4: SOLICITUD DE USO PARA GRUPOS -->
      <div id="panel-form-grupos" class="panel-formulario">
        <form id="form-grupos" class="formulario-bloque">
          <div class="fila-doble">
            <div class="campo-grupo">
              <label for="grp-responsable">Nombre del responsable / institución:</label>
              <input type="text" id="grp-responsable" class="campo-input" placeholder="Ej. Ing. Carlos Méndez / TecNM" required />
            </div>
            <div class="campo-grupo">
              <label for="grp-contacto">Teléfono o correo de contacto:</label>
              <input type="text" id="grp-contacto" class="campo-input" placeholder="Ej. 983-123-4567" required />
            </div>
          </div>
          <div class="fila-doble">
            <div class="campo-grupo">
              <label for="grp-fecha">Fecha programada de visita:</label>
              <input type="date" id="grp-fecha" class="campo-input" required />
            </div>
            <div class="campo-grupo">
              <label for="grp-asistentes">Número estimado de asistentes:</label>
              <input type="number" id="grp-asistentes" class="campo-input" min="2" max="150" placeholder="Ej. 25" required />
            </div>
          </div>
          <div class="campo-grupo">
            <label for="grp-actividad">Actividad a realizar:</label>
            <select id="grp-actividad" class="campo-input">
              <option value="Práctica académica / Educación ambiental">Práctica académica / Educación ambiental</option>
              <option value="Jornada de limpieza y reforestación">Jornada de limpieza y reforestación</option>
              <option value="Senderismo / Ruta BiciTec">Senderismo / Ruta BiciTec</option>
              <option value="Convivencia comunitaria">Convivencia comunitaria</option>
            </select>
          </div>
          <label class="checkbox-linea">
            <input type="checkbox" id="grp-compromiso" required />
            <span>Acepto el <strong>Compromiso Ambiental</strong>: respetar el reglamento de estancia, no dejar residuos y proteger la flora y fauna del Ejido.</span>
          </label>
          <button type="submit" class="btn-accion">Enviar Solicitud de Grupo</button>
        </form>
        <div id="res-form-grupos" class="resultado-caja" style="display:none;"></div>
      </div>

      <!-- FORMULARIO 5: REPORTE DE INCIDENCIAS -->
      <div id="panel-form-incidencias" class="panel-formulario" style="display:none;">
        <form id="form-incidencias" class="formulario-bloque">
          <div class="fila-doble">
            <div class="campo-grupo">
              <label for="inc-tipo">Tipo de anomalía detectada:</label>
              <select id="inc-tipo" class="campo-input">
                <option value="Acumulación de residuos / Basura">Acumulación de residuos / Basura</option>
                <option value="Daños a infraestructura o señalética">Daños a infraestructura o señalética</option>
                <option value="Fauna silvestre en riesgo">Fauna silvestre en riesgo</option>
                <option value="Falta de vigilancia / Acceso indebido">Falta de vigilancia / Acceso indebido</option>
              </select>
            </div>
            <div class="campo-grupo">
              <label for="inc-ubicacion">Ubicación o referencia en la laguna:</label>
              <input type="text" id="inc-ubicacion" class="campo-input" placeholder="Ej. Acceso principal / Orilla norte" required />
            </div>
          </div>
          <div class="campo-grupo">
            <label for="inc-descripcion">Descripción detallada de la incidencia:</label>
            <textarea id="inc-descripcion" class="campo-input" placeholder="Describe lo observado para canalizarlo al comité ejidal..." required></textarea>
          </div>
          <button type="submit" class="btn-accion" style="background-color:#d97706;">Registrar Reporte Ciudadano</button>
        </form>
        <div id="res-form-incidencias" class="resultado-caja" style="display:none;"></div>
      </div>

      <!-- FORMULARIO 6: BUZÓN DE IDEAS Y MEJORAS -->
      <div id="panel-form-ideas" class="panel-formulario" style="display:none;">
        <form id="form-ideas" class="formulario-bloque">
          <div class="fila-doble">
            <div class="campo-grupo">
              <label for="idea-autor">Tu nombre (opcional):</label>
              <input type="text" id="idea-autor" class="campo-input" placeholder="Ej. Visitante / Estudiante TecNM" />
            </div>
            <div class="campo-grupo">
              <label for="idea-categoria">Categoría de la propuesta:</label>
              <select id="idea-categoria" class="campo-input">
                <option value="Infraestructura ecológica">Infraestructura ecológica (señalética, bancas, botes)</option>
                <option value="Actividad comunitaria">Actividad comunitaria o taller ambiental</option>
                <option value="Conservación y monitoreo">Conservación y monitoreo del agua</option>
              </select>
            </div>
          </div>
          <div class="campo-grupo">
            <label for="idea-texto">Tu idea o mejora sustentable:</label>
            <textarea id="idea-texto" class="campo-input" placeholder="Propón mejoras que puedan implementarse en la Laguna del Padre..." required></textarea>
          </div>
          <button type="submit" class="btn-accion" style="background-color:#0284c7;">Enviar al Buzón de Ideas</button>
        </form>
        <div id="res-form-ideas" class="resultado-caja" style="display:none;"></div>
      </div>
    `
  },

  "Ubicación y Galería": {
    badge: "Módulo 7 • Laguna del Padre y Campo",
    html: `
      <p><strong>Ubicación Geográfica:</strong> El cuerpo de agua de la <strong>Laguna del Padre</strong> (registrado en mapas como <em>LAGUNA TEC</em>) se encuentra sobre el <strong>Camino Carrillo Puerto - Sian Ka'an</strong> en Felipe Carrillo Puerto, Quintana Roo, con conexión directa desde el Campus TecNM mediante la <strong>Ruta BiciTec</strong>.</p>

      <div class="grid-tarjetas">
        <div class="mini-card">
          <h4>🏫 Desde Campus TecNM FCP</h4>
          <p>Conexión directa por la Ruta BiciTec hacia el camino a Sian Ka'an, ideal para prácticas académicas y movilidad limpia.</p>
        </div>
        <div class="mini-card">
          <h4>🏙️ Desde el Centro de FCP</h4>
          <p>Salida directa tomando el Camino Carrillo Puerto - Sian Ka'an hacia el este hasta el espejo de agua de la laguna.</p>
        </div>
      </div>

      <!-- Mapa enfocado exactamente en la Laguna del Padre (LAGUNA TEC) -->
      <div class="mapa-contenedor">
        <iframe
          title="Mapa de ubicación exacta de la Laguna del Padre (LAGUNA TEC)"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=LAGUNA+TEC,+Felipe+Carrillo+Puerto,+Quintana+Roo&t=k&z=17&output=embed"
        ></iframe>
      </div>

      <div class="acciones-fila" style="margin-top:0.5rem; margin-bottom:1.25rem;">
        <a href="https://www.google.com/maps/dir/Tecnol%C3%B3gico+Nacional+de+M%C3%A9xico+Campus+Felipe+Carrillo+Puerto/LAGUNA+TEC,+Felipe+Carrillo+Puerto,+Quintana+Roo" target="_blank" rel="noopener noreferrer" class="btn-accion">🧭 Trazar Ruta desde Campus TecNM a la Laguna</a>
      </div>

      <!-- GALERÍA FOTOGRÁFICA REAL -->
      <h3 style="color:var(--acento-verde); font-size:1.08rem; margin-bottom:0.35rem;">📸 Galería Fotográfica Real (Levantamiento en Campo)</h3>
      <p style="font-size:0.88rem;">Guarda tus 4 fotografías reales dentro de la carpeta <code>./img/</code> (junto a este <code>index.html</code>) con los siguientes nombres para que se muestren automáticamente:</p>

      <div class="galeria-grid">
        <div class="foto-card">
          <div class="foto-marco">
            <img src="./img/foto1-entorno.jpg" alt="Entorno natural de la Laguna del Padre" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
            <span class="foto-placeholder-texto" style="display:none;">📷 Colocar imagen en:<br><strong>./img/foto1-entorno.jpg</strong></span>
          </div>
          <div class="foto-pie">
            <h4>Entorno Natural y Espejo de Agua</h4>
            <p>Vegetación ribereña y humedal principal de la Laguna del Padre.</p>
          </div>
        </div>

        <div class="foto-card">
          <div class="foto-marco">
            <img src="./img/foto2-caminata.jpg" alt="Visitantes caminando en senderos" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
            <span class="foto-placeholder-texto" style="display:none;">📷 Colocar imagen en:<br><strong>./img/foto2-caminata.jpg</strong></span>
          </div>
          <div class="foto-pie">
            <h4>Visitantes Caminando</h4>
            <p>Recorridos por las brechas y senderos naturales habilitados.</p>
          </div>
        </div>

        <div class="foto-card">
          <div class="foto-marco">
            <img src="./img/foto3-viviendas.jpg" alt="Viviendas cercanas al polígono" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
            <span class="foto-placeholder-texto" style="display:none;">📷 Colocar imagen en:<br><strong>./img/foto3-viviendas.jpg</strong></span>
          </div>
          <div class="foto-pie">
            <h4>Viviendas Cercanas</h4>
            <p>Zona habitacional colindante con el área de amortiguamiento ejidal.</p>
          </div>
        </div>

        <div class="foto-card">
          <div class="foto-marco">
            <img src="./img/foto4-comunidad.jpg" alt="Actividades comunitarias de rescate" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
            <span class="foto-placeholder-texto" style="display:none;">📷 Colocar imagen en:<br><strong>./img/foto4-comunidad.jpg</strong></span>
          </div>
          <div class="foto-pie">
            <h4>Actividades Comunitarias</h4>
            <p>Brigadas de limpieza, diagnóstico y participación estudiantil.</p>
          </div>
        </div>
      </div>
    `
  },

  "Noticias y Crónicas": {
    badge: "Avances y Equipo",
    html: `
      <div class="faq-lista">
        <article class="faq-item">
          <h3>Jornada Comunitaria de Saneamiento</h3>
          <p>Vecinos, estudiantes del TecNM y voluntarios lograron retirar residuos plásticos y maleza acumulada en el acceso principal de la laguna.</p>
        </article>
        <article class="faq-item">
          <h3>Memoria Viva de Felipe Carrillo Puerto</h3>
          <p>Pobladores mayores comparten relatos sobre cómo la Laguna del Padre ha sido punto de encuentro y frescura para generaciones enteras del Ejido.</p>
        </article>
      </div>
    `
  }
};

// Recuperar sección y tema guardados previamente
const seccionGuardada = localStorage.getItem("laguna_seccion_actual");
let seccionActual = seccionesInfo[seccionGuardada] ? seccionGuardada : "Inicio";
let modoClaro = localStorage.getItem("laguna_modo_claro") === "true";

let tiempo = 0;
let anchoPantalla = window.innerWidth;
let altoPantalla = window.innerHeight;
let cursorX = anchoPantalla / 2;
let cursorY = altoPantalla / 2;

if (modoClaro) {
  document.body.classList.add("modo-claro");
  btnTema.textContent = "Modo Oscuro";
}

function mostrarSeccion(nombreSeccion) {
  const datos = seccionesInfo[nombreSeccion];
  if (!datos) return;

  seccionActual = nombreSeccion;
  localStorage.setItem("laguna_seccion_actual", nombreSeccion);

  botonesNav.forEach((b) => {
    b.classList.toggle("activo", b.dataset.seccion === nombreSeccion);
  });

  tituloSeccion.textContent = nombreSeccion;
  badgeEstado.textContent = datos.badge;
  contenidoSeccion.innerHTML = datos.html;

  if (tarjetaCreador) {
    tarjetaCreador.classList.toggle("oculto", nombreSeccion !== "Noticias y Crónicas");
  }

  contenidoSeccion.querySelectorAll("[data-ir]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const destino = btn.dataset.ir;
      mostrarSeccion(destino);
      actualizarBarraEstado();
    });
  });

  const tabsForm = contenidoSeccion.querySelectorAll(".tab-form-btn");
  if (tabsForm.length > 0) {
    tabsForm.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabsForm.forEach((t) => t.classList.remove("activo"));
        tab.classList.add("activo");
        contenidoSeccion.querySelectorAll(".panel-formulario").forEach((panel) => {
          panel.style.display = "none";
        });
        const panelActivo = document.getElementById(`panel-${tab.dataset.form}`);
        if (panelActivo) panelActivo.style.display = "block";
      });
    });
  }

  const formGrupos = document.getElementById("form-grupos");
  if (formGrupos) {
    formGrupos.addEventListener("submit", (e) => {
      e.preventDefault();
      const resp = document.getElementById("grp-responsable").value.trim();
      const fecha = document.getElementById("grp-fecha").value;
      const asistentes = document.getElementById("grp-asistentes").value;
      const act = document.getElementById("grp-actividad").value;
      const folio = "GRP-" + Math.floor(1000 + Math.random() * 9000);

      const caja = document.getElementById("res-form-grupos");
      caja.style.display = "block";
      caja.innerHTML = `<strong>✅ Solicitud registrada (Folio: ${folio})</strong><br>Responsable: <strong>${resp}</strong> | Fecha: <strong>${fecha}</strong> | Asistentes: <strong>${asistentes}</strong><br>Actividad: <em>${act}</em>. Compromiso ambiental aceptado.`;
      formGrupos.reset();
    });
  }

  const formIncidencias = document.getElementById("form-incidencias");
  if (formIncidencias) {
    formIncidencias.addEventListener("submit", (e) => {
      e.preventDefault();
      const tipo = document.getElementById("inc-tipo").value;
      const ubicacion = document.getElementById("inc-ubicacion").value.trim();
      const folio = "INC-" + Math.floor(1000 + Math.random() * 9000);

      const caja = document.getElementById("res-form-incidencias");
      caja.style.display = "block";
      caja.innerHTML = `<strong>⚠️ Reporte enviado (Folio: ${folio})</strong><br>Tipo: <strong>${tipo}</strong> | Ubicación: <strong>${ubicacion}</strong>.<br>Tu reporte ciudadano quedó registrado para seguimiento del comité de conservación.`;
      formIncidencias.reset();
    });
  }

  const formIdeas = document.getElementById("form-ideas");
  if (formIdeas) {
    formIdeas.addEventListener("submit", (e) => {
      e.preventDefault();
      const autor = document.getElementById("idea-autor").value.trim() || "Ciudadano";
      const categoria = document.getElementById("idea-categoria").value;
      const folio = "IDEA-" + Math.floor(1000 + Math.random() * 9000);

      const caja = document.getElementById("res-form-ideas");
      caja.style.display = "block";
      caja.innerHTML = `<strong>💡 ¡Gracias por tu aporte, ${autor}! (Folio: ${folio})</strong><br>Tu propuesta en la categoría <em>"${categoria}"</em> ha sido almacenada en el buzón participativo de la Laguna del Padre.`;
      formIdeas.reset();
    });
  }
}

mostrarSeccion(seccionActual);

function redimensionar() {
  const dpr = window.devicePixelRatio || 1;
  anchoPantalla = window.innerWidth;
  altoPantalla = window.innerHeight;

  canvas.width = anchoPantalla * dpr;
  canvas.height = altoPantalla * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", redimensionar);
window.addEventListener("orientationchange", redimensionar);
redimensionar();

function actualizarBarraEstado(extra = "") {
  const textoTema = modoClaro ? "Claro" : "Oscuro";
  estadoTexto.textContent = `Sección: ${seccionActual} | Tema: ${textoTema}${extra ? " | " + extra : " | Proyecto Ejido - TecNM FCP"}`;
}

actualizarBarraEstado();

// 1. Navegación entre botones
botonesNav.forEach((boton) => {
  boton.addEventListener("click", () => {
    mostrarSeccion(boton.dataset.seccion);
    menuNavegacion.classList.remove("abierto");
    actualizarBarraEstado();
  });
});

// 2. Menú móvil
btnMenuMovil.addEventListener("click", () => {
  menuNavegacion.classList.toggle("abierto");
});

// 3. Buscador con Lupa
function ejecutarBusqueda() {
  const termino = inputBuscador.value.trim().toLowerCase();
  if (!termino) return;

  if (tarjetaCreador) {
    tarjetaCreador.classList.add("oculto");
  }

  const tempDiv = document.createElement("div");
  const resultados = Object.entries(seccionesInfo).filter(([titulo, data]) => {
    tempDiv.innerHTML = data.html;
    return (
      titulo.toLowerCase().includes(termino) ||
      tempDiv.textContent.toLowerCase().includes(termino)
    );
  });

  tituloSeccion.textContent = `Búsqueda: "${inputBuscador.value.trim()}"`;
  badgeEstado.textContent = `${resultados.length} resultado(s)`;

  if (resultados.length > 0) {
    const botonesResultados = resultados
      .map(
        ([titulo]) =>
          `<button class="btn-accion" style="margin: 0.3rem 0.3rem 0 0;" data-ir="${titulo}">Ir a ${titulo}</button>`
      )
      .join("");
    contenidoSeccion.innerHTML = `<p>Encontramos información relacionada en los siguientes módulos:</p><div class="acciones-fila">${botonesResultados}</div>`;

    contenidoSeccion.querySelectorAll("[data-ir]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const destino = btn.dataset.ir;
        mostrarSeccion(destino);
        actualizarBarraEstado();
      });
    });
  } else {
    contenidoSeccion.innerHTML = `<p>No se encontraron coincidencias para "${inputBuscador.value.trim()}".</p>`;
  }

  botonesNav.forEach((b) => b.classList.remove("activo"));
  actualizarBarraEstado(`Buscando: "${inputBuscador.value.trim()}"`);
}

btnLupa.addEventListener("click", () => {
  if (inputBuscador.classList.contains("oculto")) {
    inputBuscador.classList.remove("oculto");
    inputBuscador.focus();
  } else if (inputBuscador.value.trim() !== "") {
    ejecutarBusqueda();
  } else {
    inputBuscador.classList.add("oculto");
  }
});

inputBuscador.addEventListener("keydown", (e) => {
  if (e.key === "Enter") ejecutarBusqueda();
  if (e.key === "Escape") inputBuscador.classList.add("oculto");
});

// 4. Modo Claro / Oscuro
btnTema.addEventListener("click", () => {
  modoClaro = !modoClaro;
  localStorage.setItem("laguna_modo_claro", modoClaro);
  document.body.classList.toggle("modo-claro", modoClaro);
  btnTema.textContent = modoClaro ? "Modo Oscuro" : "Modo Claro";
  actualizarBarraEstado();
});

// 5. Interacción del mouse/toque con el agua del Canvas
const ondasToque = [];

function registrarOnda(x, y) {
  ondasToque.push({ x, y, radio: 8, opacidad: 0.35 });
  if (ondasToque.length > 12) ondasToque.shift();
}

window.addEventListener("mousemove", (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  if (Math.random() < 0.25) registrarOnda(cursorX, cursorY);
});

window.addEventListener("touchmove", (e) => {
  if (e.touches.length > 0) {
    cursorX = e.touches[0].clientX;
    cursorY = e.touches[0].clientY;
    if (Math.random() < 0.35) registrarOnda(cursorX, cursorY);
  }
}, { passive: true });

// =========================================================
// 6. SISTEMA DE SOMBRAS DE PECES EN LA LAGUNA
// =========================================================
const peces = [];
const TOTAL_PECES = 9;

function crearPez(inicioAleatorio = true) {
  const vaDerecha = Math.random() > 0.5;
  const tamano = 14 + Math.random() * 18;
  const velocidadBase = 0.45 + Math.random() * 0.75;

  return {
    x: inicioAleatorio
      ? Math.random() * anchoPantalla
      : vaDerecha
      ? -60
      : anchoPantalla + 60,
    y: altoPantalla * (0.32 + Math.random() * 0.6),
    vx: vaDerecha ? velocidadBase : -velocidadBase,
    vy: (Math.random() - 0.5) * 0.15,
    tamano: tamano,
    faseCola: Math.random() * Math.PI * 2,
    velocidadCola: 0.14 + Math.random() * 0.08,
    opacidad: 0.09 + Math.random() * 0.09,
    tiempoCambio: 120 + Math.floor(Math.random() * 240)
  };
}

for (let i = 0; i < TOTAL_PECES; i++) {
  peces.push(crearPez(true));
}

function actualizarYDibujarPeces() {
  for (let i = 0; i < peces.length; i++) {
    const p = peces[i];

    p.tiempoCambio--;
    if (p.tiempoCambio <= 0) {
      p.vy = (Math.random() - 0.5) * 0.3;
      const signo = p.vx >= 0 ? 1 : -1;
      p.vx = signo * (0.45 + Math.random() * 0.8);
      p.tiempoCambio = 150 + Math.floor(Math.random() * 250);
    }

    const dx = p.x - cursorX;
    const dy = p.y - cursorY;
    const distCursor = Math.hypot(dx, dy);
    if (distCursor < 110 && distCursor > 1) {
      p.vx += (dx / distCursor) * 0.06;
      p.vy += (dy / distCursor) * 0.04;
    }

    const velActual = Math.hypot(p.vx, p.vy);
    if (velActual > 2.2) {
      p.vx = (p.vx / velActual) * 2.2;
      p.vy = (p.vy / velActual) * 2.2;
    }

    p.x += p.vx;
    p.y += p.vy;
    p.faseCola += p.velocidadCola + velActual * 0.06;

    const minAguaY = altoPantalla * 0.3;
    const maxAguaY = altoPantalla * 0.94;
    if (p.y < minAguaY) p.vy += 0.02;
    if (p.y > maxAguaY) p.vy -= 0.02;

    if (p.x < -90 || p.x > anchoPantalla + 90) {
      peces[i] = crearPez(false);
      continue;
    }

    const angulo = Math.atan2(p.vy, p.vx);
    const movimientoCola = Math.sin(p.faseCola) * (p.tamano * 0.24);

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(angulo);

    ctx.fillStyle = modoClaro
      ? `rgba(6, 78, 59, ${p.opacidad})`
      : `rgba(45, 212, 191, ${p.opacidad * 0.85})`;

    ctx.beginPath();
    ctx.moveTo(p.tamano * 0.65, 0);
    ctx.quadraticCurveTo(0, -p.tamano * 0.28, -p.tamano * 0.55, movimientoCola * 0.3);
    ctx.lineTo(-p.tamano * 0.95, -p.tamano * 0.24 + movimientoCola);
    ctx.lineTo(-p.tamano * 0.82, movimientoCola);
    ctx.lineTo(-p.tamano * 0.95, p.tamano * 0.24 + movimientoCola);
    ctx.lineTo(-p.tamano * 0.55, movimientoCola * 0.3);
    ctx.quadraticCurveTo(0, p.tamano * 0.28, p.tamano * 0.65, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }
}

// =========================================================
// 7. BUCLE PRINCIPAL DE ANIMACIÓN DEL AGUA
// =========================================================
function animar() {
  tiempo += 0.018;

  const gradienteFondo = ctx.createLinearGradient(0, 0, 0, altoPantalla);
  if (modoClaro) {
    gradienteFondo.addColorStop(0, "#f8fafc");
    gradienteFondo.addColorStop(1, "#e0f2fe");
  } else {
    gradienteFondo.addColorStop(0, "#09090b");
    gradienteFondo.addColorStop(1, "#081c24");
  }
  ctx.fillStyle = gradienteFondo;
  ctx.fillRect(0, 0, anchoPantalla, altoPantalla);

  actualizarYDibujarPeces();

  const totalCapas = 6;
  for (let i = 0; i < totalCapas; i++) {
    const progreso = i / totalCapas;
    const nivelBaseY = altoPantalla * (0.28 + progreso * 0.68);
    const velocidad = tiempo * (0.7 + i * 0.15);
    const amplitud = 14 + i * 3;
    const frecuencia = 0.0035 - i * 0.0002;

    ctx.beginPath();
    ctx.moveTo(0, altoPantalla);

    for (let x = 0; x <= anchoPantalla + 20; x += 20) {
      const ondaPrincipal = Math.sin(x * frecuencia + velocidad + i * 1.4) * amplitud;
      const ondaSecundaria = Math.cos(x * (frecuencia * 2.1) - velocidad * 0.8) * (amplitud * 0.35);

      const dist = Math.hypot(x - cursorX, nivelBaseY - cursorY);
      const empujeCursor = Math.max(0, 150 - dist) * 0.08;

      const y = nivelBaseY + ondaPrincipal + ondaSecundaria + empujeCursor;
      ctx.lineTo(x, y);
    }

    ctx.lineTo(anchoPantalla, altoPantalla);
    ctx.closePath();

    if (modoClaro) {
      ctx.fillStyle = `rgba(2, 132, 199, ${0.035 + progreso * 0.025})`;
      ctx.strokeStyle = `rgba(2, 132, 199, ${0.14 + progreso * 0.04})`;
    } else {
      ctx.fillStyle = `rgba(20, 184, 166, ${0.03 + progreso * 0.02})`;
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.12 + progreso * 0.04})`;
    }

    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  for (let i = ondasToque.length - 1; i >= 0; i--) {
    const onda = ondasToque[i];
    onda.radio += 1.4;
    onda.opacidad -= 0.008;

    if (onda.opacidad <= 0) {
      ondasToque.splice(i, 1);
      continue;
    }

    ctx.beginPath();
    ctx.ellipse(onda.x, onda.y, onda.radio, onda.radio * 0.55, 0, 0, Math.PI * 2);
    ctx.strokeStyle = modoClaro
      ? `rgba(2, 132, 199, ${onda.opacidad})`
      : `rgba(56, 189, 248, ${onda.opacidad})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  requestAnimationFrame(animar);
}

animar();
