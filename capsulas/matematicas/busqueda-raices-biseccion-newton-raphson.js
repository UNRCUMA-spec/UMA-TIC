export default {
  id: 45,
  idOriginalReferencia: 21,
  vista: "redisenada",
  titulo: "Búsqueda de Raíces: Método de Bisección vs Newton-Raphson",
  area: "Matemáticas y ciencias básicas",
  subarea: "Métodos Numéricos",
  duracion: "11 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Métodos Numéricos",
    "Newton-Raphson",
    "Bisección",
    "Algoritmos"
  ],
  competenciaTemaCentral: "Métodos Numéricos / Aproximación iterativa de raíces de ecuaciones no lineales f(x) = 0",
  objetivoAprendizaje: "Comparar la convergencia y requisitos de los métodos de Bisección y Newton-Raphson para aproximar soluciones de ecuaciones no lineales con tolerancia controlada en un lapso de 11 minutos.",
  explicacion: "Cuando una función continua f(x) = 0 no admite despeje algebraico exacto (como e⁻ˣ - x = 0 o polinomios de grado > 4), los métodos numéricos generan sucesiones {x₀, x₁, ..., xₙ} que convergen a la raíz real α mediante métodos cerrados (acotamiento por cambio de signo) o abiertos (extrapolación mediante tangentes o secantes).",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "oYdFn7gS3k0",
  videoTitulo: "Método de Bisección vs. Newton-Raphson | Explicación Visual y Comparación — SARAmatica",
  urlVideo: "https://www.youtube.com/embed/oYdFn7gS3k0?si=PaEnxUPryR6Z6b4G",
  recursoHtml: `<div class="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4 text-slate-700">
  <div class="text-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
    <i class="fas fa-bullseye text-3xl text-emerald-700 mb-1"></i>
    <h4 class="font-bold text-slate-900 text-base">Fórmula Iterativa de Newton-Raphson</h4>
    <p class="font-serif text-lg font-bold text-emerald-800 my-1">x<sub>n+1</sub> = x<sub>n</sub> - [ f(x<sub>n</sub>) / f'(x<sub>n</sub>) ]</p>
  </div>

  <div class="space-y-2.5 text-xs">
    <details open class="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 font-bold text-slate-800 cursor-pointer hover:bg-emerald-50/50 transition select-none">
        <span class="flex items-center gap-2">
          <i class="fas fa-layer-group text-emerald-600"></i>
          <span>1. Fundamentos y Familias de Métodos</span>
        </span>
        <i class="fas fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
      </summary>
      <div class="p-3.5 pt-0 border-t border-slate-100 space-y-3 text-slate-600">
        <p class="pt-2">Cuando <strong>f(x) = 0</strong> no tiene despeje algebraico (ej. <em>e<sup>-x</sup> - x = 0</em> o polinomios de grado &gt; 4), se genera una sucesión <strong>{x<sub>0</sub>, x<sub>1</sub>, ..., x<sub>n</sub>}</strong> que se aproxima a la raíz real <strong>α</strong>:</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="bg-emerald-50/70 p-3 rounded-lg border border-emerald-200">
            <strong class="text-emerald-900 block mb-1">Métodos Cerrados (Acotamiento)</strong>
            Usan dos valores [a, b] donde <strong>f(a)·f(b) &lt; 0</strong> (Teorema de Bolzano). Son robustos y seguros, pero lentos.
          </div>
          <div class="bg-indigo-50/70 p-3 rounded-lg border border-indigo-200">
            <strong class="text-indigo-900 block mb-1">Métodos Abiertos</strong>
            Parten de 1 o 2 puntos sin encerrar la raíz, extrapolando información local. Son muy rápidos, pero pueden diverger.
          </div>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 font-bold text-slate-800 cursor-pointer hover:bg-emerald-50/50 transition select-none">
        <span class="flex items-center gap-2">
          <i class="fas fa-calculator text-emerald-600"></i>
          <span>2. Bisección vs. Newton-Raphson</span>
        </span>
        <i class="fas fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
      </summary>
      <div class="p-3.5 pt-0 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-600">
        <div class="bg-slate-50 p-3 rounded-lg border border-slate-200 mt-2 space-y-1.5">
          <strong class="text-emerald-800 block">Método de Bisección (Cerrado)</strong>
          <p>Calcula el punto medio <strong>c = (a + b) / 2</strong> y conserva la mitad con cambio de signo.</p>
          <p><strong>Velocidad:</strong> Convergencia lineal. Iteraciones: <em>n ≥ [ln(b-a) - ln(ε)] / ln(2)</em>.</p>
          <p><strong>Límite:</strong> No detecta raíces de multiplicidad par (ej. <em>f(x) = x²</em>).</p>
        </div>
        <div class="bg-slate-50 p-3 rounded-lg border border-slate-200 mt-2 space-y-1.5">
          <strong class="text-indigo-800 block">Newton-Raphson (Abierto)</strong>
          <p>Usa la recta tangente (Taylor de 1er orden) igualada a cero.</p>
          <p><strong>Velocidad:</strong> Convergencia cuadrática (duplica decimales exactos por paso).</p>
          <p><strong>Riesgo:</strong> Requiere <em>f'(x)</em>; si <em>f'(x<sub>n</sub>) ≈ 0</em> hay división por cero o divergencia.</p>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 font-bold text-slate-800 cursor-pointer hover:bg-emerald-50/50 transition select-none">
        <span class="flex items-center gap-2">
          <i class="fas fa-code-branch text-emerald-600"></i>
          <span>3. Otros Métodos (Falsa Posición, Secante, Punto Fijo)</span>
        </span>
        <i class="fas fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
      </summary>
      <div class="p-3.5 pt-0 border-t border-slate-100 space-y-2 text-slate-600">
        <div class="pt-2 space-y-2">
          <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <strong class="text-emerald-800">Falsa Posición (Cerrado):</strong> Une (a, f(a)) y (b, f(b)) con una secante. Mantiene acotamiento pero se estanca si hay alta curvatura.
          </div>
          <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <strong class="text-indigo-800">Secante (Abierto):</strong> Usa <em>x<sub>n+1</sub> = x<sub>n</sub> - f(x<sub>n</sub>)·[(x<sub>n</sub> - x<sub>n-1</sub>)/(f(x<sub>n</sub>) - f(x<sub>n-1</sub>))]</em>. Evita derivadas (convergencia ≈ 1.618), requiere 2 puntos.
          </div>
          <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <strong class="text-indigo-800">Punto Fijo (Abierto):</strong> Reescribe <em>f(x) = 0</em> como <em>x = g(x)</em> e itera <em>x<sub>n+1</sub> = g(x<sub>n</sub>)</em>. Solo converge si <strong>|g'(x)| &lt; 1</strong>.
          </div>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 font-bold text-slate-800 cursor-pointer hover:bg-emerald-50/50 transition select-none">
        <span class="flex items-center gap-2">
          <i class="fas fa-stop-circle text-emerald-600"></i>
          <span>4. Criterios de Parada y Estrategia Híbrida</span>
        </span>
        <i class="fas fa-chevron-down text-slate-400 group-open:rotate-180 transition-transform"></i>
      </summary>
      <div class="p-3.5 pt-0 border-t border-slate-100 space-y-2 text-slate-600">
        <ul class="pt-2 space-y-1.5 list-disc pl-4">
          <li><strong>Error relativo (ε<sub>s</sub>):</strong> Se detiene cuando <em>|(x<sub>n+1</sub> - x<sub>n</sub>) / x<sub>n+1</sub>| &lt; ε<sub>s</sub></em>.</li>
          <li><strong>Residuo cero (δ):</strong> Verifica <em>|f(x<sub>n+1</sub>)| &lt; δ</em> (complementa al anterior en curvas muy planas).</li>
          <li><strong>Límite máximo:</strong> Salvaguarda (ej. <em>N<sub>max</sub> = 100</em>) para evitar bucles infinitos.</li>
        </ul>
        <div class="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-amber-900">
          <strong>En la práctica (SciPy / MATLAB):</strong> Se usan métodos híbridos (como <em>Brent</em>) que inician con Bisección por seguridad y cambian a Newton/Secante para acelerar la precisión.
        </div>
      </div>
    </details>
  </div>

  <div class="pt-1 flex justify-center">
    <button
      type="button"
      data-actividad-capsula
      class="inline-flex flex-col items-center gap-2.5 bg-white hover:bg-emerald-50 text-slate-900 font-semibold text-sm px-4 py-3 rounded-xl border-2 border-emerald-600 shadow-sm transition cursor-pointer w-full max-w-xs"
    >
      <div class="w-full bg-slate-50 rounded-lg border border-slate-200 p-2.5 flex flex-col gap-1.5">
        <div class="flex justify-between items-center text-[10px] font-mono text-slate-500">
          <span>f(a) &lt; 0</span>
          <span class="text-emerald-700 font-bold">Raíz ≈ c</span>
          <span>f(b) &gt; 0</span>
        </div>
        <div class="relative flex items-center justify-between h-3 px-2">
          <div class="w-full h-0.5 bg-emerald-600"></div>
          <div class="absolute left-2 w-2 h-2 rounded-full bg-emerald-700"></div>
          <div class="w-2.5 h-2.5 rounded-full bg-indigo-700 border border-white shadow z-10"></div>
          <div class="absolute right-2 w-2 h-2 rounded-full bg-emerald-700"></div>
        </div>
        <div class="flex justify-between items-center text-xs font-bold font-mono px-1">
          <span class="text-emerald-700">a</span>
          <span class="text-indigo-800">c = (a+b)/2</span>
          <span class="text-emerald-700">b</span>
        </div>
      </div>
      <span class="inline-flex items-center gap-2">
        <span>Iniciar actividad de la cápsula</span>
`,
ejercicioPregunta: "¿Qué condición inicial debe cumplirse en el intervalo [a, b] para garantizar que existe al menos una raíz real antes de aplicar el método de Bisección?",
opciones: [
"f(a) + f(b) = 0",
"f(a) · f(b) < 0 (cambio de signo en los extremos)",
"f'(a) = f'(b)",
"f(a) > 0 y f(b) > 0"
],
respuestaCorrecta: 1,
quiz: [
{
pregunta: "¿Qué condición inicial debe cumplirse en el intervalo [a, b] para garantizar que existe al menos una raíz real antes de aplicar el método de Bisección?",
opciones: [
"f(a) + f(b) = 0",
"f(a) · f(b) < 0 (cambio de signo en los extremos)",
"f'(a) = f'(b)",
"f(a) > 0 y f(b) > 0"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué inconveniente numérico ocurre en el método de Newton-Raphson si en una iteración la derivada f'(xₙ) = 0?",
opciones: [
"Se alcanza automáticamente la raíz exacta",
"Se produce una división entre cero por tangente horizontal",
"El método se transforma en bisección",
"La convergencia se vuelve cúbica"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué orden de convergencia presenta el método de Newton-Raphson cuando se aproxima a raíces simples?",
opciones: [
"Lineal",
"Cuadrática",
"Constante",
"Logarítmica"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cómo se calcula el punto medio (c) que divide el intervalo [a, b] en cada iteración del método de Bisección?",
opciones: [
"c = (b - a) / 2",
"c = (a + b) / 2",
"c = a · b",
"c = f(a) / f(b)"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué desventaja analítica tiene el método de Newton-Raphson frente al método de Bisección?",
opciones: [
"Requiere conocer y evaluar la derivada f'(x) en cada paso",
"Siempre diverge si la función es un polinomio",
"Solo funciona para ecuaciones lineales",
"Necesita tres valores iniciales en lugar de uno"
],
respuestaCorrecta: 0
}
]
};