export default {
  orden: 24,
  titulo: "Fundamentos de Sistemas Lógicos",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "7 min",
  nivel: "Intermedio",
  formato: "Infografía + Juego Interactivo",
  tags: ["Sistemas Lógicos", "Álgebra Booleana", "Compuertas", "Binario", "Arquitectura"],
  imagenUrl: "../../assets/sistemas-logicos.jpg",
  explicacion:
    "Comprende cómo operan los sistemas digitales a partir de estados binarios (0 y 1), lógica booleana y compuertas lógicas (AND, OR, NOT, XOR) que sirven como base para el procesamiento y control de datos.",
  recursoHtml: `<div class="bg-stone-950 text-amber-50 p-5 rounded-xl border border-amber-500/40 space-y-3">
  <div class="text-xs uppercase tracking-wider text-amber-400 font-semibold">UMA-TIC · Fundamentos de Sistemas y Lógica</div>
  <h4 class="font-bold text-lg text-white">Sistemas Lógicos y Compuertas</h4>
  <p class="text-xs text-stone-300">Estados Binarios (0 / 1), Tablas de Verdad y Operaciones Lógicas</p>
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono pt-1">
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">COMPUERTA AND</span>
      <span>1 y 1 -> 1</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">COMPUERTA OR</span>
      <span>Al menos un 1 -> 1</span>
    </div>
    <div class="bg-stone-900/90 p-2.5 rounded-lg border border-stone-700">
      <span class="text-amber-300 block">COMPUERTA NOT</span>
      <span>Invierte 0 <-> 1</span>
    </div>
  </div>
</div>`,
  ejercicioPregunta:
    "En una compuerta lógica AND de dos entradas, ¿cuándo la salida es 1 (verdadero)?",
  opciones: [
    "Únicamente cuando ambas entradas son 1",
    "Cuando al menos una entrada es 0",
    "Siempre que la primera entrada sea 0",
    "Nunca, la salida de AND siempre es 0",
  ],
  respuestaCorrecta: 0,
  retroalimentacionPregunta: {
    correcta:
      "¡Excelente! La compuerta AND exige que todas sus entradas estén activas (en 1) para entregar un 1 a la salida; en cualquier otro caso entrega 0.",
    incorrecta:
      "Casi lo tienes: recuerda que AND significa 'y'. Solo produce 1 cuando la entrada A es 1 Y la entrada B también es 1.",
  },
  dinamicaInteractiva: {
    tituloJuego: "Desafío Lógico: ¡Pon a prueba tus 0 y 1!",
    puntosPorAcierto: 50,
    retos: [
      {
        id: "completar-frase-logica",
        tipo: "completar_frase",
        etiqueta: "Completa la frase",
        instruccion: "Elige el término correcto para completar el enunciado:",
        fraseAntes: "Una compuerta ",
        fraseDespues:
          " invierte el valor lógico de entrada: si entra 1 sale 0 y si entra 0 sale 1.",
        opciones: ["NOT", "AND", "OR"],
        respuestaCorrecta: 0,
        retroalimentacion: {
          correcta:
            "¡Punto ganado! La compuerta NOT (o inversora) cambia el estado lógico de 1 a 0 y de 0 a 1.",
          incorrecta:
            "¡Buen intento! La compuerta que invierte la señal de entrada es NOT.",
        },
      },
      {
        id: "adivina-palabra-logica",
        tipo: "adivinar_palabra",
        etiqueta: "Adivina el sistema numérico",
        pista:
          "Sistema de numeración en base 2 que utiliza únicamente dos dígitos (0 y 1) para representar estados lógicos.",
        longitudPista: "7 letras",
        respuestasAceptadas: ["BINARIO", "binario"],
        opcionesRapidas: ["BINARIO", "DECIMAL", "OCTAL", "HEX"],
        retroalimentacion: {
          correcta:
            "¡Adivinaste! El sistema binario usa base 2 (0 y 1) y es la base de los circuitos lógicos digitales.",
          incorrecta:
            "Pista extra: empieza con B y solo usa dos dígitos: 0 y 1.",
        },
      },
      {
        id: "desplazamiento-logica",
        tipo: "desplazamiento_o_eleccion",
        etiqueta: "Elige o desliza la salida correcta",
        instruccion:
          "Selecciona o desliza el resultado de aplicar OR a las entradas 1 y 0:",
        carrilBloques: [
          {
            id: "log-a",
            etiqueta: "Salida: 1",
            detalle: "1 OR 0 = 1",
          },
          {
            id: "log-b",
            etiqueta: "Salida: 0",
            detalle: "Solo ocurre en 0 OR 0",
          },
          {
            id: "log-c",
            etiqueta: "Salida: indefinida",
            detalle: "OR tiene salida definida",
          },
        ],
        respuestaCorrectaId: "log-a",
        retroalimentacion: {
          correcta:
            "¡Directo al blanco! En una compuerta OR basta con que una de las entradas sea 1 para que la salida sea 1.",
          incorrecta:
            "Ese bloque no corresponde a 1 OR 0: en OR, si hay al menos un 1 en la entrada, el resultado es 1.",
        },
      },
    ],
  },
};