export default {
  orden: 27,
  titulo: "Fundamentos de Ciberseguridad",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Ciberseguridad", "CIA", "Amenazas", "Vulnerabilidades", "Protección"],
  imagenUrl: "../../assets/ciberseguridad.jpg",
  explicacion:
    "Comprende los principios fundamentales de la ciberseguridad —confidencialidad, integridad y disponibilidad—, así como la relación entre amenazas, vulnerabilidades, riesgos y controles preventivos y de respuesta en sistemas y redes.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Seguridad de la Información y Redes</div>
  <h4 class="font-bold text-lg text-white">Fundamentos de Ciberseguridad</h4>
  <p class="text-xs text-stone-300">Triada CIA, Gestión de Riesgos, Controles y Resiliencia</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">CONFIDENCIALIDAD</span>
      <span>Solo quien está autorizado</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">INTEGRIDAD</span>
      <span>Datos exactos y sin alterar</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">DISPONIBILIDAD</span>
      <span>Acceso oportuno y continuo</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué principio de seguridad de la información se protege principalmente al evitar modificaciones no autorizadas en los datos?",
  opciones: [
    "La integridad",
    "La obsolescencia programada",
    "El consumo de ancho de banda",
    "La resolución de pantalla",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Excelente! La integridad garantiza que la información sea precisa, completa y no haya sido alterada de forma indebida.",
    incorrecta:
      "Casi lo tienes: evitar alteraciones no autorizadas a la información corresponde al principio de integridad.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Centro de Defensa: ¡Protege los activos de información!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-ciber",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige el término correcto para completar el enunciado:",
        fraseAntes: "La ",
        fraseDespues:
          " asegura que los sistemas y servicios estén accesibles cuando los usuarios autorizados los necesiten.",
        opciones: ["disponibilidad", "fragmentación", "compresión"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Punto ganado! La disponibilidad busca mantener operativos los servicios y datos frente a fallas o ataques de denegación.",
          incorrecta:
            "¡Buen intento! El principio que asegura el acceso oportuno a los servicios y datos es la disponibilidad.",
        },
      },
      {
        id: "adivina-palabra-ciber",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el concepto",
        pista:
          "Debilidad o falla en un sistema, configuración o proceso que puede ser aprovechada por una amenaza.",
        longitudPista: "14 letras",
        respuestasAceptadas: ["VULNERABILIDAD", "vulnerabilidad"],
        opcionesRapidas: ["VULNERABILIDAD", "FIREWALL", "CIFRADO", "TOKEN"],
        retroalimentacion: {
          correcta:
            "¡Adivinaste! Una vulnerabilidad es la debilidad que un atacante o evento adverso puede explotar.",
          incorrecta:
            "Pista extra: empieza con V y describe una debilidad o brecha aprovechable.",
        },
      },
      {
        id: "desplazamiento-ciber",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza la medida correcta",
        instruccion:
          "Selecciona o desliza una práctica clave para reducir el impacto de incidentes de seguridad:",
        carrilBloques: [
          {
            id: "cib-a",
            etiqueta: "Respaldos periódicos y MFA",
            detalle: "Copias de seguridad y doble factor de autenticación",
          },
          {
            id: "cib-b",
            etiqueta: "Compartir contraseñas en chat",
            detalle: "Expone cuentas a accesos no autorizados",
          },
          {
            id: "cib-c",
            etiqueta: "Omitir actualizaciones críticas",
            detalle: "Deja abiertas fallas ya conocidas",
          },
        ],
        respuestaCorrectaId: "cib-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! Combinar autenticacíon multifactor (MFA) y respaldos probados fortalece mucho la defensa y recuperación.",
          incorrecta:
            "Ese bloque no protege la seguridad: busca la medida que refuerza el acceso y la recuperación ante incidentes.",
        },
      },
    ],
  },
};