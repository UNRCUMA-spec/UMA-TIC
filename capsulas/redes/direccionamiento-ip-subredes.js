export default {
  orden: 22,
  titulo: "Fundamentos de Direccionamiento IP y Subredes",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Redes", "IP", "Subredes", "CIDR", "IPv4"],
  imagenUrl: "../../assets/direccionamiento-ip-subredes.jpg",
  explicacion:
    "Comprende cómo funcionan las direcciones IPv4 (como 192.168.1.40), la puerta de enlace o gateway (192.168.1.1), la máscara de subred (255.255.255.0 /24) y el diagnóstico básico con ping para dividir redes y comprobar conectividad.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Infraestructura, Redes y Ciberseguridad</div>
  <h4 class="font-bold text-lg text-white">Direccionamiento IP y Subredes</h4>
  <p class="text-xs text-stone-300">IPv4, Máscaras y Diagnóstico de Red</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">IP LOCAL</span>
      <span>192.168.1.40</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">GATEWAY</span>
      <span>192.168.1.1</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">MÁSCARA</span>
      <span>255.255.255.0 (/24)</span>
    </div>
  </div>
  <div class="text-xs font-mono bg-stone-900 p-3 rounded-lg border border-stone-800 text-emerald-300">
    Diagnóstico: ping 192.168.1.1
  </div>
</div>`,
  ejercicioPregunta:
    "¿Qué máscara de subred corresponde a una red /24 en notación decimal punteada?",
  opciones: [
    "255.255.255.0",
    "255.255.0.0",
    "255.0.0.0",
    "255.255.255.192",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Excelente! /24 significa que los primeros 24 bits están en 1 (tres octetos de 255) y los 8 bits restantes quedan para hosts (.0): 255.255.255.0.",
    incorrecta:
      "Casi lo tienes: en /24 hay 24 bits encendidos en la máscara (8 + 8 + 8 = 24), lo que equivale a 255.255.255.0. Revisa cuántos bits cubre cada octeto.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Misión Red Segura: ¡Arma y descifra las subredes!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige la palabra correcta para completar el concepto de red:",
        fraseAntes: "La ",
        fraseDespues:
          " separa la porción de red de la porción de host dentro de una dirección IPv4.",
        opciones: ["máscara de subred", "tarjeta de sonido", "carpeta compartida"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Punto ganado! La máscara de subred indica qué bits identifican a la red y cuáles quedan disponibles para los dispositivos (hosts).",
          incorrecta:
            "¡Buen intento! Recuerda que la máscara de subred es la que delimita la parte de red y la parte de host.",
        },
      },
      {
        id: "adivina-palabra",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina la palabra oculta",
        pista:
          "Notación compacta que va después de una diagonal (como /24 o /26) para indicar cuántos bits pertenecen a la red.",
        longitudPista: "4 letras",
        respuestasAceptadas: ["CIDR", "cidr"],
        opcionesRapidas: ["CIDR", "DNS", "DHCP", "MAC"],
        retroalimentacion: {
          correcta:
            "¡Adivinaste! CIDR (Classless Inter-Domain Routing) es la notación con barra diagonal (/prefijo) que define el tamaño de la red.",
          incorrecta:
            "Pista extra: empieza con C y termina con R; se usa junto a la diagonal (/24, /26) para resumir prefijos de red.",
        },
      },
      {
        id: "reto-desplazamiento",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Desplaza o elige el bloque correcto",
        instruccion:
          "Desliza o selecciona el bloque de red que corresponde a una subred /24:",
        carrilBloques: [
          {
            id: "bloque-a",
            etiqueta: "192.168.10.0/24",
            detalle: "254 hosts útiles",
          },
          {
            id: "bloque-b",
            etiqueta: "10.0.0.0/8",
            detalle: "Red Clase A amplia",
          },
          {
            id: "bloque-c",
            etiqueta: "172.16.0.0/16",
            detalle: "Red privada /16",
          },
        ],
        respuestaCorrectaId: "bloque-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! 192.168.10.0/24 usa máscara 255.255.255.0 y suele emplearse en redes locales segmentadas.",
          incorrecta:
            "Ese bloque no es /24: busca el que termina en /24 (192.168.10.0/24) y observa cómo cambia el prefijo.",
        },
      },
    ],
  },
};
