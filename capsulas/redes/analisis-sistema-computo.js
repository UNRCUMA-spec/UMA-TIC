export default {
  orden: 26,
  titulo: "Análisis de un Sistema de Cómputo",
  area: "Infraestructura, arquitectura, Redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Sistema de Cómputo", "Análisis", "Rendimiento", "Cuellos de Botella", "Recursos"],
  imagenUrl: "../../assets/analisis-sistema-computo.jpg",
  explicacion:
    "Aprende a analizar un sistema de cómputo evaluando sus componentes (CPU, memoria, almacenamiento, red y sistema operativo), requisitos de carga, consumo de recursos y posibles cuellos de botella para diagnosticar y mejorar su desempeño.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Evaluación y Diagnóstico de Sistemas</div>
  <h4 class="font-bold text-lg text-white">Análisis de un Sistema de Cómputo</h4>
  <p class="text-xs text-stone-300">Carga de Trabajo, Recursos Críticos, Latencia y Cuellos de Botella</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">CARGA Y USO</span>
      <span>CPU, RAM, Disco y Red</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">DIAGNÓSTICO</span>
      <span>Identificar cuellos de botella</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">OPTIMIZACIÓN</span>
      <span>Ajuste y escalabilidad</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué indica principalmente un cuello de botella al analizar el desempeño de un sistema de cómputo?",
  opciones: [
    "Un componente o recurso que limita el rendimiento general del sistema bajo cierta carga",
    "Que el monitor necesita limpiarse por fuera",
    "Que el sistema ya no puede apagar sus ventiladores",
    "Que el teclado está desconectado de la red",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Muy bien! Un cuello de botella ocurre cuando un recurso (como RAM insuficiente, disco lento o saturación de red) frena el avance del resto del sistema.",
    incorrecta:
      "Casi lo tienes: un cuello de botella se refiere al recurso o etapa que limita el rendimiento global cuando el sistema está en operación.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Diagnóstico del Sistema: ¡Detecta qué está fallando!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-analisis",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige la opción correcta para completar el análisis:",
        fraseAntes: "Si un equipo satura constantemente su memoria principal y comienza a paginar en disco, suele notarse mayor ",
        fraseDespues:
          " en la respuesta de las aplicaciones.",
        opciones: ["lentitud", "capacidad física", "resolución de pantalla"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Excelente! Depender del intercambio en disco por falta de RAM incrementa la latencia y provoca lentitud notable.",
          incorrecta:
            "¡Buen intento! Cuando falta RAM y se usa disco de intercambio, el efecto principal es la lentitud en la respuesta.",
        },
      },
      {
        id: "adivina-palabra-analisis",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el concepto",
        pista:
          "Tiempo de espera o demora entre una solicitud y su respuesta dentro de un sistema o red.",
        longitudPista: "8 letras",
        respuestasAceptadas: ["LATENCIA", "latencia"],
        opcionesRapidas: ["LATENCIA", "BACKUP", "KERNEL", "DRIVER"],
        retroalimentacion: {
          correcta:
            "¡Correcto! Medir la latencia ayuda a detectar retrasos en procesos, discos o conexiones de red.",
          incorrecta:
            "Pista extra: empieza con L y mide el tiempo de espera o demora.",
        },
      },
      {
        id: "desplazamiento-analisis",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza la acción correcta",
        instruccion:
          "Selecciona o desliza la buena práctica al analizar un sistema antes de cambiar piezas:",
        carrilBloques: [
          {
            id: "ana-a",
            etiqueta: "Medir uso real de CPU, RAM y disco",
            detalle: "Basar decisiones en métricas y carga de trabajo",
          },
          {
            id: "ana-b",
            etiqueta: "Cambiar todo a ciegas",
            detalle: "Genera gastos sin resolver la causa",
          },
          {
            id: "ana-c",
            etiqueta: "Ignorar alertas y registros",
            detalle: "Oculta fallas recurrentes del sistema",
          },
        ],
        respuestaCorrectaId: "ana-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! Revisar métricas reales de CPU, memoria, almacenamiento y red permite atacar la causa exacta.",
          incorrecta:
            "Ese bloque no es buena práctica de análisis: primero hay que medir el comportamiento real del sistema.",
        },
      },
    ],
  },
};