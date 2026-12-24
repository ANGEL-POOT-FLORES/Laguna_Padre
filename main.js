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
