export default {
  orden: 30,
  titulo: "Fundamentos de Redes",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Fundamentos de Redes", "IP", "DNS", "Puerta de Enlace", "Diagnóstico"],
  imagenUrl: "../../assets/fundamentos-de-redes.jpg",
  explicacion:
    "Comprende cómo se comunican los equipos en una red local y hacia redes externas: dirección IP y máscara de subred, puerta de enlace (gateway), resolución de nombres con DNS y pruebas rápidas de conectividad como ping.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Conectividad y Diagnóstico de Red</div>
  <h4 class="font-bold text-lg text-white">Fundamentos de Redes</h4>
  <p class="text-xs text-stone-300">IP y Máscara, Puerta de Enlace, DNS y Pruebas de Conectividad</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">DIRECCIONAMIENTO</span>
      <span>IP Local, Máscara y Gateway</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">NOMBRES</span>
      <span>DNS (dominio -> IP)</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">DIAGNÓSTICO</span>
      <span>Pruebas ping y conectividad</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué función cumple el servicio DNS en una red de computadoras?",
  opciones: [
    "Traducir nombres de dominio legibles (como un sitio web) a direcciones IP",
    "Enfriar los puertos del switch o router",
    "Reemplazar el cableado físico de toda la red",
    "Aumentar la capacidad de la memoria RAM del equipo",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Excelente! DNS resuelve nombres de dominio hacia direcciones IP para que los equipos localicen el destino correcto en la red.",
    incorrecta:
      "Casi lo tienes: DNS se encarga de traducir nombres de dominio a direcciones IP.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Mapa de Conectividad: ¡Verifica el flujo de red!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-redes",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige la opción correcta para completar el enunciado:",
        fraseAntes: "La ",
        fraseDespues:
          " (gateway) actúa como el punto de salida de una red local hacia otras redes o hacia Internet.",
        opciones: ["puerta de enlace", "unidad óptica", "fuente de alimentación"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Punto ganado! La puerta de enlace envía el tráfico destinado a redes externas fuera de la subred local.",
          incorrecta:
            "¡Buen intento! El dispositivo o dirección que conecta la red local con redes externas es la puerta de enlace (gateway).",
        },
      },
      {
        id: "adivina-palabra-redes",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el comando",
        pista:
          "Utilidad clásica de diagnóstico de red que envía paquetes de prueba a un destino para comprobar alcanzabilidad y tiempo de respuesta.",
        longitudPista: "4 letras",
        respuestasAceptadas: ["PING", "ping"],
        opcionesRapidas: ["PING", "BIOS", "SWAP", "RAID"],
        retroalimentacion: {
          correcta:
            "¡Adivinaste! El comando ping verifica si un host responde y mide la demora de ida y vuelta.",
          incorrecta:
            "Pista extra: empieza con P y tiene 4 letras; sirve para probar conectividad con un equipo o IP.",
        },
      },
      {
        id: "desplazamiento-redes",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza la prueba correcta",
        instruccion:
          "Selecciona o desliza qué conviene probar primero cuando un equipo no navega por nombre de dominio:",
        carrilBloques: [
          {
            id: "red-a",
            etiqueta: "Probar ping a IP local/gateway y revisar DNS",
            detalle: "Distingue entre fallo de enlace local y resolución de nombres",
          },
          {
            id: "red-b",
            etiqueta: "Formatear el disco de arranque",
            detalle: "Medida extrema sin relación directa con el diagnóstico inicial",
          },
          {
            id: "red-c",
            etiqueta: "Desactivar la tarjeta de red",
            detalle: "Corta por completo la comunicación del equipo",
          },
        ],
        respuestaCorrectaId: "red-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! Probar conectividad IP/gateway y verificar DNS ayuda a ubicar rápido dónde se corta la ruta.",
          incorrecta:
            "Ese bloque no ayuda a diagnosticar la red: busca el que prueba conectividad y resolución de nombres.",
        },
      },
    ],
  },
};