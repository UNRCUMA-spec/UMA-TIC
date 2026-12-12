export default {
  id: 46,
  idOriginalReferencia: 22,
  vista: "redisenada",
  titulo: "Integración Numérica: Regla del Trapecio y Simpson 1/3",
  area: "Matemáticas y ciencias básicas",
  subarea: "Métodos Numéricos",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Métodos Numéricos",
    "Regla de Simpson",
    "Trapecio",
    "Aproximación"
  ],
  competenciaTemaCentral: "Métodos Numéricos / Cuadratura numérica mediante fórmulas de Newton-Cotes",
  objetivoAprendizaje: "Aproximar integrales definidas de funciones complejas o datos discretos aplicando las reglas compuestas del Trapecio y Simpson 1/3 en un lapso de 10 minutos.",
  explicacion: "Cuando una integral definida carece de antiderivada elemental o proviene de mediciones discretas de sensores, la cuadratura numérica divide [a, b] en n subintervalos de ancho h = (b - a)/n: 1. Regla del Trapecio: Interpola segmentos lineales entre puntos consecutivos. 2. Regla de Simpson 1/3: Ajusta arcos parabólicos de segundo grado cada dos subintervalos, exigiendo que n sea un número par y reduciendo notablemente el error.",
  tipoRecursoVisual: "Video Breve YouTube",
  urlVideo: "https://www.youtube.com/watch?v=hITvDl921Q4",
  videoId: "hITvDl921Q4",
  videoTitulo: "Integración numérica: reglas del trapecio y de Simpson",
  descripcionRecurso: "Guía en cascada de las fórmulas compuestas del Trapecio y Simpson 1/3, tabla comparativa de precisión y trucos de resolución rápida.",
  recursoHtml: `<div class="space-y-4 text-left font-sans">
  <!-- Bloque 1: Introducción en Cascada -->
  <div class="bg-slate-50 p-5 rounded-xl border-l-4 border-vino-800 shadow-sm">
    <h4 class="font-bold text-slate-800 text-base mb-1">¿Cuándo usar Newton-Cotes?</h4>
    <p class="text-xs text-slate-700 leading-relaxed">
      Aproxima el valor de una integral definida evaluando la función en puntos equidistantes. Es ideal cuando una función carece de antiderivada elemental (como <strong>e<sup>-x²</sup></strong>) o cuando solo tienes datos discretos de sensores.
    </p>
  </div>

  <!-- Bloque 2: Paso 1 - Preparación de la Malla -->
  <div class="bg-white p-5 rounded-xl border border-slate-200 border-l-4 border-amber-500 shadow-sm space-y-2">
    <h4 class="font-bold text-slate-800 text-sm">1. Preparación de la Malla (Paso Común)</h4>
    <p class="text-xs text-slate-600">Divide el intervalo cerrado <strong>[a, b]</strong> en <strong>n</strong> subintervalos iguales:</p>
    <div class="bg-slate-100 p-3 rounded-lg font-serif text-xs text-slate-800 space-y-1">
      <p><strong>• Ancho de paso (h o Δx):</strong> h = (b - a) / n</p>
      <p><strong>• Nodos de evaluación (x<sub>i</sub>):</strong> x<sub>i</sub> = a + i · h &nbsp;(para i = 0, 1, 2, ..., n)</p>
    </div>
    <p class="text-[11px] text-amber-800 bg-amber-50 p-2 rounded border border-amber-200">
      <strong>Nota clave:</strong> Si tienes <em>n</em> subintervalos, siempre tendrás <strong>n + 1</strong> puntos totales (desde x<sub>0</sub> = a hasta x<sub>n</sub> = b).
    </p>
  </div>

  <!-- Bloque 3: Paso 2 - Fórmulas Compuestas -->
  <div class="bg-amber-50/70 p-5 rounded-xl border border-amber-200 border-l-4 border-vino-900 shadow-sm space-y-3">
    <h4 class="font-bold text-slate-800 text-sm">2. Fórmulas Compuestas de Newton-Cotes</h4>
    
    <div class="bg-white p-3.5 rounded-lg border border-amber-100 space-y-1">
      <h5 class="font-bold text-vino-900 text-xs">A. Regla Compuesta del Trapecio (Cualquier n)</h5>
      <p class="text-xs text-slate-600">Une puntos consecutivos con segmentos rectos (grado 1):</p>
      <p class="font-serif text-sm font-bold text-slate-900 py-1">∫<sub>a</sub><sup>b</sup> f(x)dx ≈ (h / 2) · [ f(x<sub>0</sub>) + 2·Σf(x<sub>i</sub>) + f(x<sub>n</sub>) ]</p>
      <p class="text-[11px] text-slate-700"><strong>Patrón de pesos:</strong> [1, <strong>2, 2, 2, ..., 2</strong>, 1]</p>
    </div>

    <div class="bg-white p-3.5 rounded-lg border border-amber-100 space-y-1">
      <h5 class="font-bold text-vino-900 text-xs">B. Regla Compuesta de Simpson 1/3 (Exige n par)</h5>
      <p class="text-xs text-slate-600">Ajusta arcos parabólicos (grado 2) cada dos subintervalos:</p>
      <p class="font-serif text-sm font-bold text-slate-900 py-1">∫<sub>a</sub><sup>b</sup> f(x)dx ≈ (h / 3) · [ f(x<sub>0</sub>) + 4·Σf(x<sub>impar</sub>) + 2·Σf(x<sub>par</sub>) + f(x<sub>n</sub>) ]</p>
      <p class="text-[11px] text-slate-700"><strong>Patrón de pesos:</strong> [1, <strong>4, 2, 4, 2, ..., 4</strong>, 1]</p>
    </div>
  </div>

  <!-- Bloque 4: Comparación Rápida -->
  <div class="bg-white p-5 rounded-xl border border-slate-200 border-l-4 border-slate-700 shadow-sm overflow-x-auto">
    <h4 class="font-bold text-slate-800 text-sm mb-2">3. Comparación Rápida y Precisión</h4>
    <table class="w-full text-xs text-left border-collapse">
      <thead>
        <tr class="bg-slate-800 text-white">
          <th class="p-2 rounded-tl-lg">Característica</th>
          <th class="p-2">Trapecio Compuesto</th>
          <th class="p-2 rounded-tr-lg">Simpson 1/3 Compuesto</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200">
        <tr>
          <td class="p-2 font-semibold text-slate-700">Geometría</td>
          <td class="p-2 text-slate-600">Segmentos rectos (grado 1)</td>
          <td class="p-2 text-slate-600">Arcos parabólicos (grado 2)</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-2 font-semibold text-slate-700">Requisito para n</td>
          <td class="p-2 text-slate-600">Cualquier entero (n ≥ 1)</td>
          <td class="p-2 font-bold text-vino-900">Estrictamente par (2, 4, 6...)</td>
        </tr>
        <tr>
          <td class="p-2 font-semibold text-slate-700">Orden del error</td>
          <td class="p-2 text-slate-600">O(h²) (Error moderado)</td>
          <td class="p-2 text-slate-600">O(h⁴) (Error muy bajo)</td>
        </tr>
        <tr class="bg-slate-50">
          <td class="p-2 font-semibold text-slate-700">Exactitud</td>
          <td class="p-2 text-slate-600">Polinomios de grado ≤ 1</td>
          <td class="p-2 text-slate-600">Polinomios de grado ≤ 3</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Bloque 5: Trucos y Consejos -->
  <div class="bg-emerald-50/60 p-5 rounded-xl border border-emerald-200 border-l-4 border-emerald-600 shadow-sm space-y-2">
    <h4 class="font-bold text-emerald-950 text-sm">4. Trucos y Consejos para Resolver en 10 Minutos</h4>
    <ul class="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
      <li><strong>Usa tabla de pesos:</strong> Multiplica directo sin reescribir fórmulas. Extremos van por <strong>1</strong>; internos van por <strong>2</strong> (Trapecio) o alternando <strong>4, 2, 4, 2...</strong> empezando y terminando en 4 (Simpson 1/3).</li>
      <li><strong>Puntos vs. Subintervalos:</strong> Si un sensor entrega <strong>7 mediciones</strong>, tienes <em>n = 7 - 1 = 6</em> subintervalos (par, aplica Simpson 1/3). Con 6 mediciones (<em>n = 5</em>), no puedes usar Simpson puro en todo el tramo.</li>
      <li><strong>Si n es impar (ej. n = 5):</strong> Aplica <strong>Simpson 1/3</strong> en los primeros 4 subintervalos y cierra el último con la <strong>Regla del Trapecio</strong> simple, sumando ambos resultados.</li>
      <li><strong>Calculadora en RAD:</strong> Si hay funciones trigonométricas (sen, cos, tan), verifica que esté en radianes (RAD) y no en grados (DEG).</li>
      <li><strong>Valida con el promedio:</strong> El resultado debe acercarse al área del rectángulo base por altura promedio: <em>(b - a) · f̄</em>. Si difiere mucho, revisa <em>h</em> o los pesos.</li>
    </ul>
  </div>
</div>`,
  ejercicioPregunta: "¿Qué requisito debe cumplir el número de subintervalos (n) para poder aplicar la regla compuesta de Simpson 1/3?",
  opciones: [
    "n debe ser un número primo",
    "n debe ser un número par",
    "n debe ser múltiplo de 3",
    "n puede ser cualquier entero impar"
  ],
  respuestaCorrecta: 1,
  quiz: [
    {
      pregunta: "¿Qué requisito debe cumplir el número de subintervalos (n) para poder aplicar la regla compuesta de Simpson 1/3?",
      opciones: [
        "n debe ser un número primo",
        "n debe ser un número par",
        "n debe ser múltiplo de 3",
        "n puede ser cualquier entero impar"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué tipo de polinomio interpolador utiliza la regla de Simpson 1/3 para aproximar la curva en cada par de subintervalos?",
      opciones: [
        "Polinomio lineal (grado 1)",
        "Polinomio cuadrático o parábola (grado 2)",
        "Polinomio cúbico (grado 3)",
        "Polinomio constante (grado 0)"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cómo se calcula el tamaño de paso h al dividir el intervalo [a, b] en n subintervalos iguales?",
      opciones: [
        "h = (b - a) / n",
        "h = (a + b) / n",
        "h = n / (b - a)",
        "h = (b - a) · n"
      ],
      respuestaCorrecta: 0
    },
    {
      pregunta: "¿Qué figura geométrica utiliza la Regla del Trapecio para aproximar el área en cada subintervalo?",
      opciones: [
        "Rectángulos de altura fija",
        "Trapecios unidos por segmentos rectos entre puntos consecutivos",
        "Arcos circulares",
        "Polinomios cúbicos"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Por qué la regla de Simpson 1/3 suele ser más precisa que la regla del Trapecio para funciones suaves?",
      opciones: [
        "Porque ignora los extremos del intervalo",
        "Porque ajusta parábolas (polinomios de grado 2) que siguen mejor la curvatura",
        "Porque usa menos evaluaciones de la función",
        "Porque solo funciona con funciones lineales"
      ],
      respuestaCorrecta: 1
    }
  ],
  referencias: [
    {
      titulo: "Integración numérica: reglas del trapecio y de Simpson (video en español).",
url: "https://www.youtube.com/watch?v=hITvDl921Q4"
}
]
};