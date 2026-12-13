export default {
  orden: 23,
  titulo: "Introducción a las TIC",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "6 min",
  nivel: "Básico",
  formato: "Infografía + Juego Interactivo",
  tags: ["TIC", "Infraestructura", "Redes", "Comunicación", "Sistemas"],
  imagenUrl: "../../assets/introduccion-a-las-tic.jpg",
  explicacion:
    "Conoce qué son las Tecnologías de la Información y la Comunicación (TIC), cómo integran hardware, software, redes y datos, y cuál es su papel en la conexión, gestión y transformación de procesos.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Fundamentos de Tecnología</div>
  <h4 class="font-bold text-lg text-white">Introducción a las TIC</h4>
  <p class="text-xs text-stone-300">Hardware, Software, Conectividad y Gestión de Información</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">INFRAESTRUCTURA</span>
      <span>Equipos y redes</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">APLICACIONES</span>
      <span>Sistemas y servicios</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">DATOS</span>
      <span>Información útil</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué combinan principalmente las Tecnologías de la Información y la Comunicación (TIC)?",
  opciones: [
    "Hardware, software, redes y sistemas para procesar y transmitir información",
    "Únicamente cables eléctricos sin dispositivos ni programas",
    "Solo hojas de cálculo impresas en papel",
    "Exclusivamente cámaras fotográficas analógicas",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Muy bien! Las TIC integran recursos tecnológicos, redes y aplicaciones para capturar, procesar, almacenar y compartir información.",
    incorrecta:
      "Casi lo tienes: las TIC abarcan tanto el soporte físico y de red como los programas y servicios que permiten comunicar y gestionar información.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Reto TIC: ¡Conecta los conceptos clave!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-tic",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige la opción correcta para completar la idea:",
        fraseAntes: "Las ",
        fraseDespues:
          " facilitan el intercambio de información y la automatización de procesos mediante dispositivos y redes.",
        opciones: ["TIC", "impresoras térmicas", "pilas alcalinas"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Excelente! Las TIC permiten comunicar datos y apoyar procesos digitales a través de infraestructura y software.",
          incorrecta:
            "¡Buen intento! La respuesta correcta son las TIC, ya que engloban las tecnologías de información y comunicación.",
        },
      },
      {
        id: "adivina-palabra-tic",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el término",
        pista:
          "Conjunto de componentes físicos de un equipo o red (como servidores, routers, computadoras o dispositivos móviles).",
        longitudPista: "8 letras",
        respuestasAceptadas: ["HARDWARE", "hardware"],
        opcionesRapidas: ["HARDWARE", "PROTOCOLO", "NAVEGADOR", "ARCHIVO"],
        retroalimentacion: {
          correcta:
            "¡Correcto! El hardware es la parte física del sistema que ejecuta y transporta lo que gestiona el software.",
          incorrecta:
            "Pista extra: empieza con H y se refiere a los elementos físicos y tangibles del equipo.",
        },
      },
      {
        id: "desplazamiento-tic",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza el componente correcto",
        instruccion:
          "Selecciona o desliza la opción que representa un beneficio clave de las TIC:",
        carrilBloques: [
          {
            id: "tic-a",
            etiqueta: "Comunicación y acceso rápido",
            detalle: "Conexión y consulta de información",
          },
          {
            id: "tic-b",
            etiqueta: "Bloqueo total de archivos",
            detalle: "Interrumpe el trabajo diario",
          },
          {
            id: "tic-c",
            etiqueta: "Eliminación de respaldos",
            detalle: "Aumenta el riesgo de pérdida",
          },
        ],
        respuestaCorrectaId: "tic-a",
        retroalimentacion: {
          correcta:
            "¡Punto para ti! Agilizar la comunicación, el acceso a la información y la colaboración es uno de los aportes centrales de las TIC.",
          incorrecta:
            "Ese bloque no representa un beneficio de las TIC: busca el que favorece la comunicación y el acceso a la información.",
        },
      },
    ],
  },
};