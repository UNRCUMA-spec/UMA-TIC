export default {
  orden: 28,
  titulo: "Implicaciones en la Distribución y Uso de los Sistemas y Aplicaciones",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Sistemas", "Aplicaciones", "Licenciamiento", "Despliegue", "Mantenimiento"],
  imagenUrl: "../../assets/implicaciones-distribucion-uso-sistemas-aplicaciones.jpg",
  explicacion:
    "Analiza las implicaciones técnicas, operativas, legales y organizacionales al distribuir y utilizar sistemas y aplicaciones: modelos de despliegue (local, nube o híbrido), licenciamiento y cumplimiento, actualizaciones y compatibilidad, seguridad y soporte continuo.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Gestión y Operación de Aplicaciones</div>
  <h4 class="font-bold text-lg text-white">Distribución y Uso de Sistemas y Aplicaciones</h4>
  <p class="text-xs text-stone-300">Despliegue, Licenciamiento, Actualizaciones y Responsabilidad Operativa</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">DESPLIEGUE</span>
      <span>Local, Nube o Híbrido</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">LICENCIAS</span>
      <span>Derechos, usuarios y cumplimiento</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">OPERACIÓN</span>
      <span>Parches, compatibilidad y soporte</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué aspecto resulta clave al distribuir y operar aplicaciones en una organización respecto al software instalado?",
  opciones: [
    "Cumplir con los términos de licencia, compatibilidad y mantenimiento continuo",
    "Instalar versiones sin probar en ningún equipo",
    "Desactivar por completo las actualizaciones de seguridad",
    "Ignorar cuántos usuarios acceden al sistema",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Excelente! Respetar licencias, verificar compatibilidad y planear actualizaciones y soporte evita riesgos legales, fallas y paradas operativas.",
    incorrecta:
      "Casi lo tienes: la buena distribución y uso de aplicaciones exige atender licenciamiento, compatibilidad y mantenimiento continuo.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Control de Despliegue: ¡Evalúa el uso de aplicaciones!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-dist",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige la opción correcta para completar la idea:",
        fraseAntes: "Una ",
        fraseDespues:
          " define las condiciones legales de uso, cantidad de usuarios o duración permitida sobre una aplicación o sistema.",
        opciones: ["licencia de software", "resolución gráfica", "fuente tipográfica"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Punto ganado! La licencia de software establece cómo, cuándo y bajo qué límites puede usarse o distribuirse un programa.",
          incorrecta:
            "¡Buen intento! El instrumento que fija los términos y límites de uso de un programa es la licencia de software.",
        },
      },
      {
        id: "adivina-palabra-dist",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el modelo de entrega",
        pista:
          "Modelo en el que las aplicaciones se alojan y operan en la nube y se acceden normalmente mediante suscripción o servicio web.",
        longitudPista: "4 letras",
        respuestasAceptadas: ["SAAS", "SaaS", "saas"],
        opcionesRapidas: ["SAAS", "BIOS", "RAID", "PING"],
        retroalimentacion: {
          correcta:
            "¡Adivinaste! SaaS (Software como Servicio) facilita la entrega y actualización centralizada de aplicaciones en la nube.",
          incorrecta:
            "Pista extra: son las siglas de Software as a Service (4 letras).",
        },
      },
      {
        id: "desplazamiento-dist",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza la decisión correcta",
        instruccion:
          "Selecciona o desliza una buena práctica antes de desplegar una actualización a todos los usuarios:",
        carrilBloques: [
          {
            id: "dst-a",
            etiqueta: "Probar en entorno de prueba y respaldar",
            detalle: "Valida compatibilidad y reduce interrupciones",
          },
          {
            id: "dst-b",
            etiqueta: "Cambiar todo en horario pico sin avisar",
            detalle: "Aumenta el riesgo de caídas y confusión",
          },
          {
            id: "dst-c",
            etiqueta: "Borrar registros previos de instalación",
            detalle: "Dificulta revertir si algo falla",
          },
        ],
        respuestaCorrectaId: "dst-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! Probar previamente y contar con respaldos ayuda a desplegar cambios con menor impacto en los usuarios.",
          incorrecta:
            "Ese bloque no es buena práctica: busca el que valida compatibilidad y protege ante fallos durante el despliegue.",
        },
      },
    ],
  },
};