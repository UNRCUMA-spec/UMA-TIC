export default {
  orden: 25,
  titulo: "Fundamentos de Organización Computacional",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Organización Computacional", "CPU", "Memoria", "Buses", "E/S"],
  imagenUrl: "../../assets/organizacion-computacional.jpg",
  explicacion:
    "Comprende cómo se estructuran y comunican los componentes internos de un sistema de cómputo —CPU (ALU y unidad de control), jerarquía de memoria, buses de datos, direcciones y control, y módulos de entrada/salida— para ejecutar instrucciones.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Arquitectura y Organización de Cómputo</div>
  <h4 class="font-bold text-lg text-white">Organización Computacional</h4>
  <p class="text-xs text-stone-300">CPU, Jerarquía de Memoria, Buses del Sistema y Entrada/Salida</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">CPU</span>
      <span>Unidad de Control + ALU</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">MEMORIA</span>
      <span>Registros -> Caché -> RAM</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">BUSES Y E/S</span>
      <span>Datos, Direcciones y Control</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué componente de la CPU se encarga de coordinar el ciclo de búsqueda, decodificación y ejecución de instrucciones?",
  opciones: [
    "La unidad de control (UC)",
    "El ventilador del gabinete",
    "El cable de red Ethernet",
    "La unidad de estado sólido externa",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Excelente! La unidad de control dirige el flujo de instrucciones y señales entre la memoria, la ALU y los demás componentes.",
    incorrecta:
      "Casi lo tienes: la tarea de coordinar cómo y cuándo se ejecutan las instrucciones corresponde a la unidad de control (UC) dentro de la CPU.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Ruta del Procesador: ¡Arma la organización del equipo!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-org",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige el componente correcto para completar el enunciado:",
        fraseAntes: "La ",
        fraseDespues:
          " realiza las operaciones aritméticas y lógicas (como sumas, restas y comparaciones) dentro del procesador.",
        opciones: ["ALU", "fuente de poder", "tarjeta de red"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Punto ganado! La ALU (Unidad Aritmético Lógica) ejecuta los cálculos matemáticos y las operaciones lógicas.",
          incorrecta:
            "¡Buen intento! El bloque que ejecuta cálculos y operaciones lógicas en la CPU es la ALU.",
        },
      },
      {
        id: "adivina-palabra-org",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el término",
        pista:
          "Memoria ultrarrápida cercana a la CPU que guarda copias de instrucciones y datos usados con frecuencia para reducir tiempos de espera.",
        longitudPista: "5 letras",
        respuestasAceptadas: ["CACHE", "CACHÉ", "cache", "caché"],
        opcionesRapidas: ["CACHÉ", "BIOS", "PUERTO", "SECTOR"],
        retroalimentacion: {
          correcta:
            "¡Adivinaste! La memoria caché acelera el acceso a datos frecuentes entre la CPU y la memoria principal (RAM).",
          incorrecta:
            "Pista extra: empieza con C y es la memoria intermedia de alta velocidad ubicada junto al procesador.",
        },
      },
      {
        id: "desplazamiento-org",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza la función correcta",
        instruccion:
          "Selecciona o desliza el rol del bus de direcciones en la organización computacional:",
        carrilBloques: [
          {
            id: "org-a",
            etiqueta: "Indicar dónde está el dato",
            detalle: "Transporta direcciones de memoria o E/S",
          },
          {
            id: "org-b",
            etiqueta: "Enfriar el procesador",
            detalle: "Función térmica, no de bus",
          },
          {
            id: "org-c",
            etiqueta: "Reemplazar la memoria RAM",
            detalle: "El bus transporta señales, no almacena",
          },
        ],
        respuestaCorrectaId: "org-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! El bus de direcciones especifica la ubicación en memoria o dispositivo que se va a leer o escribir.",
          incorrecta:
            "Ese bloque no describe al bus de direcciones: busca el que indica la ubicación o dirección donde se encuentra el dato.",
        },
      },
    ],
  },
};