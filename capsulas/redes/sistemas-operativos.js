export default {
  orden: 29,
  titulo: "Fundamentos de Sistemas Operativos",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Sistemas Operativos", "Procesos", "Memoria", "Sistema de Archivos", "Kernel"],
  imagenUrl: "../../assets/sistemas-operativos.jpg",
  explicacion:
    "Comprende cómo funciona un sistema operativo como intermediario entre el hardware y las aplicaciones: gestión de procesos y planificación de CPU, administración de memoria RAM y swap, sistemas de archivos, controladores y seguridad de acceso.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Gestión y Operación de Sistemas</div>
  <h4 class="font-bold text-lg text-white">Fundamentos de Sistemas Operativos</h4>
  <p class="text-xs text-stone-300">Gestión de Procesos, Administración de Memoria y Sistema de Archivos</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">PROCESOS Y CPU</span>
      <span>Listo, Ejecutando, Bloqueado</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">MEMORIA</span>
      <span>RAM, Paginación y Swap</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">ALMACENAMIENTO</span>
      <span>Archivos, Permisos y E/S</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué función principal cumple el sistema operativo respecto al hardware y los programas del usuario?",
  opciones: [
    "Administrar recursos como CPU, memoria, archivos y dispositivos, sirviendo de interfaz",
    "Sustituir físicamente al procesador y la memoria RAM",
    "Imprimir documentos sin necesidad de controladores ni energía",
    "Configurar direcciones IP sin tarjeta de red",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Excelente! El sistema operativo coordina los recursos del equipo y ofrece servicios y aislamiento a las aplicaciones y usuarios.",
    incorrecta:
      "Casi lo tienes: el sistema operativo gestiona recursos como CPU, memoria, almacenamiento y E/S para que funcionen las aplicaciones.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Consola del Kernel: ¡Controla procesos y memoria!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-so",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige el término correcto para completar el enunciado:",
        fraseAntes: "Un ",
        fraseDespues:
          " es un programa en ejecución que requiere recursos como tiempo de CPU, memoria y descriptores.",
        opciones: ["proceso", "cable UTP", "gabinete"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Punto ganado! Un proceso representa una instancia de un programa en ejecución gestionada por el sistema operativo.",
          incorrecta:
            "¡Buen intento! La unidad de ejecución que administra el sistema operativo con su estado y recursos es un proceso.",
        },
      },
      {
        id: "adivina-palabra-so",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el núcleo",
        pista:
          "Componente central del sistema operativo con privilegios elevados que gestiona procesos, memoria, E/S y llamadas al sistema.",
        longitudPista: "6 letras",
        respuestasAceptadas: ["KERNEL", "kernel"],
        opcionesRapidas: ["KERNEL", "CACHE", "SOCKET", "SHELL"],
        retroalimentacion: {
          correcta:
            "¡Adivinaste! El kernel es el núcleo del sistema operativo que media entre el software y el hardware.",
          incorrecta:
            "Pista extra: empieza con K y es el núcleo principal del sistema operativo.",
        },
      },
      {
        id: "desplazamiento-so",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza la función correcta",
        instruccion:
          "Selecciona o desliza qué hace el sistema operativo cuando un proceso espera una operación lenta de disco o red:",
        carrilBloques: [
          {
            id: "so-a",
            etiqueta: "Cambiar a estado bloqueado y ceder CPU",
            detalle: "Evita desperdiciar ciclos de procesador esperando E/S",
          },
          {
            id: "so-b",
            etiqueta: "Apagar el disco duro de inmediato",
            detalle: "Interrumpiría la operación solicitada",
          },
          {
            id: "so-c",
            etiqueta: "Borrar los archivos temporales del usuario",
            detalle: "No resuelve la espera de entrada/salida",
          },
        ],
        respuestaCorrectaId: "so-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! Pasar el proceso a estado bloqueado permite que el planificador asigne la CPU a otro proceso listo.",
          incorrecta:
            "Ese bloque no describe el manejo de espera de E/S: busca el que cambia el estado del proceso y aprovecha la CPU.",
        },
      },
    ],
  },
};