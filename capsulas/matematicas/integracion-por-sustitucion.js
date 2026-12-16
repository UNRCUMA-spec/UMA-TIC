export default {
  id: 47,
  idOriginalReferencia: 23,
  vista: "redisenada",
  titulo: "Integración por Sustitución Algebraica: Cambio de Variable u = g(x)",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Integral",
  duracion: "11 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Cálculo Integral",
    "Sustitución Algebraica",
    "Cambio de Variable",
    "Regla de la Cadena",
    "Antiderivadas"
  ],
  competenciaTemaCentral: "Cálculo Integral / Método de sustitución algebraica u = g(x)",
  objetivoAprendizaje: "Identificar funciones compuestas dentro de un integrando, ejecutar el cambio de variable u = g(x) con su diferencial du y restituir la variable original en un lapso de 11 minutos.",
  explicacion: "La integración por sustitución algebraica (o cambio de variable u = g(x)) es la operación inversa a la regla de la cadena y permite transformar integrales complejas con funciones compuestas en integrales inmediatas. Para lograrlo, se reemplaza una expresión interna compleja y su derivada por una sola variable u y su diferencial du. Explora los conceptos fundamentales, los 4 pasos del algoritmo y los trucos para elegir u desplegando cada sección:",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "me4h_Ye3o3Y",
  videoTitulo: "Integración por sustitución | Introducción — Matemáticas profe Alex",
  urlVideo: "https://youtube.com",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-700">Cápsula Interactiva · ∫ f(g(x))·g'(x) dx / Sustitución</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Integración por Sustitución Algebraica: Cambio de Variable u = g(x)
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para comprender conceptos, explorar recursos y poner lo aprendido en práctica.
    </p>
  </div>

  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-square-root-alt text-3xl text-slate-800"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Cambio de Variable u = g(x)</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar la fórmula general, el algoritmo en 4 pasos y los trucos prácticos</p>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Conceptos Fundamentales y Fórmula General -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-violet-300">1</span>
          Conceptos Fundamentales y Fórmula General
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>El método funciona cuando el integrando tiene la estructura de una función compuesta multiplicada por la derivada de su función interna:</p>
        <div class="bg-cyan-50/80 p-2 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          ∫ f(g(x)) · g'(x) dx = ∫ f(u) du = F(u) + C = F(g(x)) + C
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Función interna (u):</strong> Es la expresión "atrapada" dentro de otra operación (una raíz, una potencia, un exponente, un logaritmo o un ángulo trigonométrico).</li>
          <li><strong>Diferencial (du):</strong> Es la derivada de <strong>u</strong> multiplicada por <strong>dx</strong>, es decir, <strong>du = g'(x) dx</strong>. Nunca es solo la derivada; el <strong>dx</strong> es obligatorio para poder sustituir el diferencial original.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Los 4 Pasos del Algoritmo -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Los 4 Pasos del Algoritmo
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Sigue esta secuencia ordenada para resolver cualquier integral por sustitución en menos de 11 minutos:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong>Elegir u = g(x):</strong> Selecciona la función interna cuya derivada (ignorando constantes) aparezca multiplicando en el resto de la integral.</li>
          <li><strong>Calcular du y despejar:</strong> Deriva <strong>u</strong> respecto a <strong>x</strong> (<strong>du = g'(x) dx</strong>). Si falta o sobra una constante numérica, despéjala hacia el lado de <strong>du</strong> (ej. <strong>du / 3 = x² dx</strong>).</li>
          <li><strong>Reescribir e integrar en u:</strong> Sustituye cada parte de la integral original para que no quede ninguna <strong>x</strong>. Resuelve la integral básica en términos de <strong>u</strong>.</li>
          <li><strong>Restituir la variable original:</strong> Cambia nuevamente <strong>u</strong> por <strong>g(x)</strong> y suma la constante de integración <strong>+ C</strong> (si es integral indefinida).</li>
        </ol>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Elegir u en Segundos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">3</span>
          Trucos y Consejos para Elegir "u" en Segundos
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-violet-50/70 p-2.5 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-slate-900 block">A. ¿Qué elegir como "u" según la estructura? (Orden de prioridad)</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>Dentro de una raíz o paréntesis con potencia:</strong> Ej. en <strong>∫ x√(x² + 5) dx</strong>, elige <strong>u = x² + 5</strong>.</li>
            <li><strong>En el exponente de una base (e<sup>u</sup> o a<sup>u</sup>):</strong> Ej. en <strong>∫ e<sup>4x</sup> dx</strong>, elige <strong>u = 4x</strong>.</li>
            <li><strong>En el denominador de una fracción:</strong> Especialmente si el numerador tiene un grado menor en una unidad al denominador. Ej. en <strong>∫ [2x / (x² + 1)] dx</strong>, elige <strong>u = x² + 1</strong> (lleva a <strong>ln|u|</strong>).</li>
            <li><strong>El argumento de una función trigonométrica o logarítmica:</strong> Ej. en <strong>∫ cos(3x) dx</strong>, elige <strong>u = 3x</strong>; en <strong>∫ [ln(x) / x] dx</strong>, elige <strong>u = ln(x)</strong>.</li>
          </ul>
        </div>
        <div class="space-y-1.5">
          <strong class="text-slate-900 block">B. Reglas de Oro para Evitar Errores (Meta: &lt; 11 min)</strong>
          <ul class="list-disc pl-4 space-y-1.5">
            <li><strong>Las constantes entran y salen, las variables NO:</strong> Si al calcular <strong>du</strong> te falta un número (por ejemplo, necesitas <strong>5 dx</strong> y solo tienes <strong>dx</strong>), multiplica por <strong>5</strong> adentro y divide entre <strong>5</strong> afuera (<strong>1/5</strong>). Pero si te falta una <strong>x</strong>, esa elección de <strong>u</strong> no sirve.</li>
            <li><strong>Prohibido mezclar x y u en la misma integral:</strong> Nunca escribas algo como <strong>∫ x · u³ du</strong>. Antes de integrar, toda <strong>x</strong> debe haber desaparecido por completo.</li>
            <li><strong>Cuidado con los límites en integrales definidas (∫<sub>a</sub><sup>b</sup>):</strong> Cambia también los límites evaluando <strong>u(a)</strong> y <strong>u(b)</strong> para integrar directo en <strong>u</strong> y ahorrarte el paso 4, o resuelve como indefinida, regresa a <strong>x</strong> y evalúa en <strong>a</strong> y <strong>b</strong>.</li>
• 
Truco para sustituciones lineales (u = ax + b): Si u es una expresión lineal simple como 5x - 2, la integral siempre será la fórmula inmediata dividida entre el coeficiente de x (en este caso, dividida entre 5).
• 
Verifica derivando: Si te sobran 30 segundos al terminar, deriva tu resultado final usando la regla de la cadena; debes obtener exactamente el integrando original.
`,
ejercicioPregunta: "En el método de integración por sustitución u = g(x), ¿qué expresión corresponde correctamente al diferencial du?",
opciones: [
"du = g(x) + dx",
"du = g'(x) dx",
"du = g'(x) / dx",
"du = ∫ g(x) dx"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "En el método de integración por sustitución u = g(x), ¿qué expresión corresponde correctamente al diferencial du?",
opciones: [
"du = g(x) + dx",
"du = g'(x) dx",
"du = g'(x) / dx",
"du = ∫ g(x) dx"
],
respuestaCorrecta: 1
},
{
pregunta: "Al resolver la integral indefinida ∫ 2x · (x² + 5)⁴ dx mediante cambio de variable, ¿cuál es la elección más adecuada para u?",
opciones: [
"u = 2x",
"u = x² + 5",
"u = (x² + 5)⁴",
"u = x²"
],
respuestaCorrecta: 1
},
{
pregunta: "Según las reglas del cambio de variable, ¿qué ocurre si al calcular du te falta una constante numérica (por ejemplo, necesitas 3 dx y solo tienes dx)?",
opciones: [
"El método de sustitución no se puede aplicar",
"Se multiplica por 3 dentro de la integral y se divide entre 3 (1/3) fuera de ella",
"Se agrega el número 3 directamente al resultado final sin compensar",
"Se elimina la variable x del integrando"
],
respuestaCorrecta: 1
},
{
pregunta: "En una integral que es una fracción, como ∫ [(2x - 1) / (x² - x + 4)] dx, ¿cuál es el criterio principal para saber que conviene elegir u igual al denominador?",
opciones: [
"Que el denominador sea siempre un número primo",
"Que la derivada del denominador coincida (salvo constantes) con el numerador",
"Que el numerador tenga mayor grado que el denominador",
"Que no exista constante de integración"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es el cuarto y último paso obligatorio al resolver una integral indefinida por sustitución?",
opciones: [
"Evaluar la función en x = 0",
"Restituir la variable original reemplazando u por g(x) y sumar la constante + C",
"Dejar el resultado expresado en términos de u para simplificar",
"Volver a integrar el resultado respecto a x"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "En el método de integración por sustitución u = g(x), ¿qué expresión corresponde correctamente al diferencial du?",
opciones: [
"du = g(x) + dx",
"du = g'(x) dx",
"du = g'(x) / dx",
"du = ∫ g(x) dx"
],
respuestaCorrecta: 1
},
{
pregunta: "Al resolver la integral indefinida ∫ 2x · (x² + 5)⁴ dx mediante cambio de variable, ¿cuál es la elección más adecuada para u?",
opciones: [
"u = 2x",
"u = x² + 5",
"u = (x² + 5)⁴",
"u = x²"
],
respuestaCorrecta: 1
},
{
pregunta: "Según las reglas del cambio de variable, ¿qué ocurre si al calcular du te falta una constante numérica (por ejemplo, necesitas 3 dx y solo tienes dx)?",
opciones: [
"El método de sustitución no se puede aplicar",
"Se multiplica por 3 dentro de la integral y se divide entre 3 (1/3) fuera de ella",
"Se agrega el número 3 directamente al resultado final sin compensar",
"Se elimina la variable x del integrando"
],
respuestaCorrecta: 1
},
{
pregunta: "En una integral que es una fracción, como ∫ [(2x - 1) / (x² - x + 4)] dx, ¿cuál es el criterio principal para saber que conviene elegir u igual al denominador?",
opciones: [
"Que el denominador sea siempre un número primo",
"Que la derivada del denominador coincida (salvo constantes) con el numerador",
"Que el numerador tenga mayor grado que el denominador",
"Que no exista constante de integración"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es el cuarto y último paso obligatorio al resolver una integral indefinida por sustitución?",
opciones: [
"Evaluar la función en x = 0",
"Restituir la variable original reemplazando u por g(x) y sumar la constante + C",
"Dejar el resultado expresado en términos de u para simplificar",
"Volver a integrar el resultado respecto a x"
],
respuestaCorrecta: 1
}
]
};