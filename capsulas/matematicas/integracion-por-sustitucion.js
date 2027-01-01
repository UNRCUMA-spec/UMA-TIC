export default {
  vista: "redisenada",
  titulo: "Integración por Sustitución Algebraica: Cambio de Variable u = g(x)",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Integral",
  duracion: "11 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/integra-x-sustitucion.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Cálculo Integral",
    "Sustitución Algebraica",
    "Cambio de Variable",
    "Regla de la Cadena",
    "Antiderivadas",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Integral / Método de sustitución algebraica u = g(x)",
  objetivoAprendizaje: "Identificar funciones compuestas dentro de un integrando, ejecutar el cambio de variable u = g(x) con su diferencial du y restituir la variable original en un lapso de 11 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/integra-x-sustitucion.jpg"
        alt="Esquema del método de integración por sustitución: identificar u y du, integrar, sustituir u y solución"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">integración por sustitución algebraica</strong> (o cambio de variable <code>u = g(x)</code>) es la operación inversa a la regla de la cadena y permite transformar integrales complejas con funciones compuestas en integrales inmediatas.
    </p>
    <p>
      Se reemplaza una expresión interna compleja y su diferencial <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">du = g'(x) dx</span> por una sola variable <span class="bg-cyan-100 text-cyan-900 font-semibold px-1.5 py-0.5 rounded border border-cyan-300">u</span>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "me4h_Ye3o3Y",
  videoTitulo: "Integración por sustitución | Introducción — Matemáticas profe Alex",
  urlVideo: "https://www.youtube.com/embed/me4h_Ye3o3Y",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · ∫ f(g(x))·g'(x) dx · Cambio de Variable u = g(x)</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Integración por Sustitución Algebraica: Cambio de Variable u = g(x)
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Explora la fórmula general, los 4 pasos del algoritmo y los criterios prácticos para elegir u en segundos.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Conceptos Fundamentales y Fórmula General
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>El método funciona cuando el integrando tiene la estructura de una función compuesta multiplicada por la derivada de su función interna:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          ∫ f(g(x)) · g'(x) dx = ∫ f(u) du = F(u) + C = F(g(x)) + C
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Función interna (u):</strong> Expresión atrapada dentro de una raíz, potencia, exponente, logaritmo o ángulo trigonométrico.</li>
          <li><strong class="text-violet-800">Diferencial (du):</strong> Es <code>du = g'(x) dx</code>. El diferencial <code>dx</code> es obligatorio para sustituir toda la expresión diferencial.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Los 4 Pasos del Algoritmo
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Elegir u = g(x):</strong> Selecciona la función interna cuya derivada (salvo constantes) aparezca multiplicando en el integrando.</li>
          <li><strong class="text-violet-800">Calcular du y despejar:</strong> Deriva <code>u</code> (<code>du = g'(x) dx</code>) y ajusta constantes numéricas si hace falta.</li>
          <li><strong class="text-cyan-800">Reescribir e integrar en u:</strong> Sustituye por completo <code>u</code> y <code>du</code> hasta que no quede ninguna <code>x</code>, y resuelve la integral inmediata.</li>
          <li><strong class="text-amber-800">Restituir la variable original:</strong> Reemplaza <code>u</code> por <code>g(x)</code> y suma <code>+ C</code> en integrales indefinidas.</li>
        </ol>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Prioridad para Elegir "u"
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Raíces o potencias:</strong> En <code>∫ x√(x² + 5) dx</code>, prueba <code>u = x² + 5</code>.</li>
          <li><strong class="text-violet-800">Exponentes o argumentos:</strong> En <code>∫ e<sup>4x</sup> dx</code> usa <code>u = 4x</code>; en <code>∫ cos(3x) dx</code> usa <code>u = 3x</code>.</li>
          <li><strong class="text-cyan-800">Denominadores:</strong> En <code>∫ [2x / (x² + 1)] dx</code>, elegir <code>u = x² + 1</code> lleva a una forma logarítmica <code>ln|u|</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Reglas de Oro para Evitar Errores
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Constantes sí, variables no:</strong> Puedes compensar constantes numéricas (multiplicar adentro y dividir afuera), pero nunca "inventar" variables faltantes.</li>
          <li><strong class="text-violet-800">Sin mezclar variables:</strong> La integral transformada debe quedar enteramente en términos de <code>u</code> y <code>du</code>.</li>
          <li><strong class="text-cyan-800">Comprobación rápida:</strong> Deriva el resultado final con la regla de la cadena para verificar que recupera el integrando original.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="integracion-sustitucion">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>En el método de integración por sustitución <code>u = g(x)</code>, ¿qué expresión corresponde correctamente al diferencial <code>du</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. El diferencial de u = g(x) es du = g'(x) dx, no una suma." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">du = g(x) + dx</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Al derivar u = g(x) respecto a x se obtiene du = g'(x) dx." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">du = g'(x) dx</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. El diferencial du multiplica a g'(x) por dx." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">du = g'(x) / dx</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. Eso corresponde a una antiderivada o integral, no al diferencial du." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">du = ∫ g(x) dx</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para resolver una integral por sustitución <code>u = g(x)</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="s3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Integrar en términos de <code>u</code> y restituir <code>u = g(x)</code> sumando <code>+ C</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="s1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Elegir la función interna <code>u = g(x)</code> y calcular <code>du = g'(x) dx</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="s2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Reescribir la integral completamente en términos de <code>u</code> y <code>du</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>La integración por sustitución es la operación inversa a la regla de la cadena de la derivación.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Sustitución deshace la composición y derivada interna propia de la regla de la cadena." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. El método de sustitución corresponde precisamente a la inversa de la regla de la cadena." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la elección o regla correcta para cada situación:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">∫ 2x(x² + 5)⁴ dx:</span>
          <select data-concepto="∫ 2x(x² + 5)⁴ dx" data-ans="a" aria-label="Relacionar u para potencia" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Elegir u = x² + 5, pues du = 2x dx</option>
            <option value="b">Multiplicar por 3 adentro y por 1/3 afuera</option>
            <option value="c">Restituir u = g(x) y sumar + C</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Falta constante 3:</span>
          <select data-concepto="Falta constante 3" data-ans="b" aria-label="Relacionar ajuste de constante" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Elegir u = x² + 5, pues du = 2x dx</option>
            <option value="b">Multiplicar por 3 adentro y por 1/3 afuera</option>
            <option value="c">Restituir u = g(x) y sumar + C</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Cierre indefinido:</span>
          <select data-concepto="Cierre indefinido" data-ans="c" aria-label="Relacionar cierre de integral" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Elegir u = x² + 5, pues du = 2x dx</option>
            <option value="b">Multiplicar por 3 adentro y por 1/3 afuera</option>
            <option value="c">Restituir u = g(x) y sumar + C</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si eliges <code>u = 5x - 2</code>, ¿cuál es el coeficiente que acompaña a <code>dx</code> en <code>du = ( ? ) dx</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="5" placeholder="Escribe el número..." aria-label="Derivada de 5x - 2" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! La derivada de 5x - 2 respecto a x es 5, así que du = 5 dx." data-err="Inténtalo de nuevo (deriva 5x - 2 respecto a x)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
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
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] En el método de integración por sustitución u = g(x), ¿qué expresión corresponde correctamente al diferencial du?",
      "opciones": [
        "du = g(x) + dx",
        "du = g'(x) dx",
        "du = g'(x) / dx",
        "du = ∫ g(x) dx"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para resolver una integral por sustitución u = g(x)",
      "instrucciones": "Ordena la secuencia del cambio de variable.",
      "items": [
        { "id": "s3", "texto": "Integrar en términos de u y restituir u = g(x) sumando + C." },
        { "id": "s1", "texto": "Elegir la función interna u = g(x) y calcular du = g'(x) dx." },
        { "id": "s2", "texto": "Reescribir la integral completamente en términos de u y du." }
      ],
      "respuestaCorrecta": ["s1", "s2", "s3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] La integración por sustitución es la operación inversa a la regla de la cadena.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada caso con la acción o elección adecuada:",
      "pares": [
        { "concepto": "∫ 2x(x² + 5)⁴ dx", "definicion": "Elegir u = x² + 5, pues du = 2x dx" },
        { "concepto": "Falta constante 3", "definicion": "Multiplicar por 3 adentro y por 1/3 afuera" },
        { "concepto": "Cierre indefinido", "definicion": "Restituir u = g(x) y sumar + C" }
      ],
      "respuestaCorrecta": {
        "∫ 2x(x² + 5)⁴ dx": "Elegir u = x² + 5, pues du = 2x dx",
        "Falta constante 3": "Multiplicar por 3 adentro y por 1/3 afuera",
        "Cierre indefinido": "Restituir u = g(x) y sumar + C"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si eliges u = 5x - 2, ¿cuál es el número que acompaña a dx en du = ( ? ) dx?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "5"
    }
  ],
  quiz: [
    {
      "pregunta": "En el método de integración por sustitución u = g(x), ¿qué expresión corresponde correctamente al diferencial du?",
      "opciones": [
        "du = g(x) + dx",
        "du = g'(x) dx",
        "du = g'(x) / dx",
        "du = ∫ g(x) dx"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Al resolver la integral indefinida ∫ 2x · (x² + 5)⁴ dx mediante cambio de variable, ¿cuál es la elección más adecuada para u?",
      "opciones": [
        "u = 2x",
        "u = x² + 5",
        "u = (x² + 5)⁴",
        "u = x²"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Según las reglas del cambio de variable, ¿qué ocurre si al calcular du te falta una constante numérica (por ejemplo, necesitas 3 dx y solo tienes dx)?",
      "opciones": [
        "El método de sustitución no se puede aplicar",
        "Se multiplica por 3 dentro de la integral y se divide entre 3 (1/3) fuera de ella",
        "Se agrega el número 3 directamente al resultado final sin compensar",
        "Se elimina la variable x del integrando"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "En una integral que es una fracción, como ∫ [(2x - 1) / (x² - x + 4)] dx, ¿cuál es el criterio principal para saber que conviene elegir u igual al denominador?",
      "opciones": [
        "Que el denominador sea siempre un número primo",
        "Que la derivada del denominador coincida (salvo constantes) con el numerador",
        "Que el numerador tenga mayor grado que el denominador",
        "Que no exista constante de integración"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es el cuarto y último paso obligatorio al resolver una integral indefinida por sustitución?",
      "opciones": [
        "Evaluar la función en x = 0",
        "Restituir la variable original reemplazando u por g(x) y sumar la constante + C",
        "Dejar el resultado expresado en términos de u para simplificar",
        "Volver a integrar el resultado respecto a x"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "En ∫ e^(4x) dx, ¿qué cambio de variable directo simplifica el exponente?",
      "opciones": [
        "A) u = 4x",
        "B) u = x²",
        "C) u = ln(x)"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si en una integral transformada queda mezclada la variable x con u, significa que:",
      "opciones": [
        "A) Falta completar la sustitución de x y dx en términos de u y du",
        "B) El resultado ya está terminado",
        "C) La constante C vale cero"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
