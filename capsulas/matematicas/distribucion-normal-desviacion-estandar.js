export default {
  vista: "redisenada",
  titulo: "Distribución Normal, Media y Desviación Estándar",
  area: "Matemáticas y ciencias básicas",
  subarea: "Probabilidad y Estadística",
  duracion: "9 min",
  nivel: "Básico",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/distribucion-normal.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Probabilidad y Estadística",
    "Distribución Normal",
    "Desviación Estándar",
    "Analítica",
    "TIC"
  ],
  competenciaTemaCentral: "Probabilidad y Estadística / Distribución normal N(μ, σ²), estandarización Z y regla empírica",
  objetivoAprendizaje: "Interpretar los parámetros de media y desviación estándar en una distribución normal, estandarizar puntuaciones Z y aplicar la regla empírica en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/distribucion-normal.jpg"
        alt="Distribuciones de probabilidad y curva normal"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">distribución normal</strong> o campana de Gauss modela fenómenos continuos simétricos alrededor de su media <strong class="text-violet-800">μ</strong>, con dispersión controlada por la desviación estándar <strong class="text-cyan-800">σ</strong>.
    </p>
    <p>
      Su importancia en <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">ciencia de datos y TIC</span> radica en el Teorema del Límite Central. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "NGfFT29rNbs",
  videoTitulo: "Distribución Normal, Media y Desviación Estándar",
  urlVideo: "https://youtu.be/NGfFT29rNbs?si=lX4hALQNTVItNPnT",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · N(μ, σ²) · Puntuación Z · Regla 68-95-99.7</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Distribución Normal, Media y Desviación Estándar
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Explora los parámetros de la curva normal, la estandarización Z y la regla empírica aplicada a métricas y análisis de datos.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Parámetros (μ, σ) y Propiedades Esenciales
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Media (μ):</strong> Define el centro de simetría y el punto más alto de la campana. En una distribución normal ideal, la media, la mediana y la moda coinciden exactamente.</li>
          <li><strong class="text-violet-800">Desviación estándar (σ) y varianza (σ²):</strong> Controlan el ancho y la altura de la curva. Un valor pequeño de σ concentra los datos cerca del centro; un valor grande los dispersa hacia los extremos.</li>
          <li><strong class="text-cyan-800">Área bajo la curva:</strong> La probabilidad total bajo la función de densidad siempre es igual a <strong>1 (100%)</strong>, y la curva es asintótica al eje horizontal.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Estandarización Z = (X - μ) / σ
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Convierte cualquier distribución normal <code>N(μ, σ²)</code> a la <strong>distribución normal estándar N(0, 1)</strong>, donde <code>μ = 0</code> y <code>σ = 1</code>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900">
          Z = (X - μ) / σ
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Interpretación directa:</strong> Indica a cuántas desviaciones estándar se encuentra <code>X</code> respecto a la media <code>μ</code>.</li>
          <li><strong class="text-violet-800">Signo de Z:</strong> Positivo si <code>X &gt; μ</code>, negativo si <code>X &lt; μ</code>, y <code>0</code> si <code>X = μ</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Regla Empírica (68 - 95 - 99.7)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-3 leading-relaxed">
        <p>Estima la proporción de observaciones en intervalos simétricos alrededor de la media:</p>
        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="bg-fuchsia-50/70 p-2.5 rounded-lg border border-fuchsia-200">
            <strong>μ ± 1σ</strong><br/>
            <span class="text-fuchsia-800 font-bold">~68%</span><br/>
            <span class="text-[11px] text-slate-500">1 desviación</span>
          </div>
          <div class="bg-violet-50/70 p-2.5 rounded-lg border border-violet-200">
            <strong>μ ± 2σ</strong><br/>
            <span class="text-violet-800 font-bold">~95%</span><br/>
            <span class="text-[11px] text-slate-500">2 desviaciones</span>
          </div>
          <div class="bg-cyan-50/70 p-2.5 rounded-lg border border-cyan-200">
            <strong>μ ± 3σ</strong><br/>
            <span class="text-cyan-800 font-bold">~99.7%</span><br/>
            <span class="text-[11px] text-slate-500">3 desviaciones</span>
          </div>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Consejos Clave y Errores Frecuentes
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>No confundir σ con σ²:</strong> En <code>N(μ, σ²)</code> aparece la varianza, pero en <code>Z = (X - μ) / σ</code> se divide entre la desviación estándar <code>σ</code>.</li>
          <li><strong>Áreas en intervalos:</strong> En variables continuas, la probabilidad se asocia a áreas en un intervalo y no a un punto exacto aislado.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>En una distribución normal, ¿qué porcentaje aproximado de los datos se encuentra dentro de <code>±2</code> desviaciones estándar respecto a la media?</p>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. ~68% corresponde a ±1 desviación estándar.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">68%</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! Aproximadamente el 95% (95.45%) cae dentro de μ ± 2σ.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">95%</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. 50% corresponde a cada mitad simétrica.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">50%</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. ~99.7% corresponde a ±3 desviaciones estándar.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">99.7%</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para calcular una puntuación estandarizada <code>Z</code>:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Dividir la diferencia obtenida entre la desviación estándar <code>σ</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Identificar el valor observado <code>X</code>, la media <code>μ</code> y la desviación estándar <code>σ</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Restar la media al valor observado: <code>X - μ</code>.</span></div>
      </div>
      <button type="button" onclick="const inputs=[...this.previousElementSibling.querySelectorAll('input')]; const ok=inputs.every(i=>i.value===i.dataset.ans); this.nextElementSibling.textContent=ok?'¡Orden correcto (1, 2, 3)!':'Revisa el orden e inténtalo de nuevo.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>En una distribución normal estándar <code>Z</code>, la media es <code>μ = 0</code> y la desviación estándar es <code>σ = 1</code>.</p>
      <div class="flex gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! La normal estándar se define con μ = 0 y σ = 1.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. En N(0, 1), μ = 0 y σ = 1.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la descripción correcta para cada intervalo o parámetro:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">μ ± 1σ:</span>
          <select data-ans="a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Aproximadamente 68% de los datos en una normal</option>
            <option value="b">Aproximadamente 99.7% de los datos en una normal</option>
            <option value="c">Área total bajo cualquier curva de densidad normal</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">μ ± 3σ:</span>
          <select data-ans="b" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Aproximadamente 68% de los datos en una normal</option>
            <option value="b">Aproximadamente 99.7% de los datos en una normal</option>
            <option value="c">Área total bajo cualquier curva de densidad normal</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Área total:</span>
          <select data-ans="c" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Aproximadamente 68% de los datos en una normal</option>
            <option value="b">Aproximadamente 99.7% de los datos en una normal</option>
            <option value="c">Área total bajo cualquier curva de densidad normal</option>
          </select>
        </div>
      </div>
      <button type="button" onclick="const sels=[...this.previousElementSibling.querySelectorAll('select')]; const ok=sels.every(s=>s.value===s.dataset.ans); this.nextElementSibling.textContent=ok?'¡Excelente! Todas las relaciones coinciden.':'Al menos una relación es incorrecta.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si un dato <code>X</code> coincide exactamente con la media <code>μ</code>, ¿cuál es su puntuación estandarizada <code>Z</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" placeholder="Escribe el número..." class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" onclick="const val=this.previousElementSibling.value.trim(); const ok=(val==='0'); this.parentElement.nextElementSibling.textContent=ok?'¡Correcto! Z = (μ - μ) / σ = 0.':'Inténtalo de nuevo (evalúa Z cuando X = μ).'; this.parentElement.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "En una distribución normal estándar, ¿qué porcentaje aproximado de los datos se encuentra dentro de ±2 desviaciones estándar respecto a la media?",
  opciones: [
    "68%",
    "95%",
    "50%",
    "99.7%"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] En una distribución normal estándar, ¿qué porcentaje aproximado de los datos se encuentra dentro de ±2 desviaciones estándar respecto a la media?",
      "opciones": [
        "68%",
        "95%",
        "50%",
        "99.7%"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para calcular una puntuación Z",
      "instrucciones": "Coloca en orden la secuencia para estandarizar un valor X.",
      "items": [
        { "id": "z3", "texto": "Dividir la diferencia obtenida entre la desviación estándar σ." },
        { "id": "z1", "texto": "Identificar el valor observado X, la media μ y la desviación estándar σ." },
        { "id": "z2", "texto": "Restar la media al valor observado: X - μ." }
      ],
      "respuestaCorrecta": ["z1", "z2", "z3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] En una distribución normal estándar Z, μ = 0 y σ = 1.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada concepto con su valor o interpretación:",
      "pares": [
        { "concepto": "μ ± 1σ", "definicion": "Aproximadamente 68% de los datos en una normal" },
        { "concepto": "μ ± 3σ", "definicion": "Aproximadamente 99.7% de los datos en una normal" },
        { "concepto": "Área total", "definicion": "Área total bajo cualquier curva de densidad normal" }
      ],
      "respuestaCorrecta": {
        "μ ± 1σ": "Aproximadamente 68% de los datos en una normal",
        "μ ± 3σ": "Aproximadamente 99.7% de los datos en una normal",
        "Área total": "Área total bajo cualquier curva de densidad normal"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si un dato X coincide exactamente con la media μ de una distribución normal, ¿cuál es su puntuación estandarizada Z?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "0"
    }
  ],
  quiz: [
    {
      "pregunta": "En una distribución normal estándar, ¿qué porcentaje aproximado de los datos se encuentra dentro de ±2 desviaciones estándar respecto a la media?",
      "opciones": [
        "68%",
        "95%",
        "50%",
        "99.7%"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Qué valores tienen la media (μ) y la desviación estándar (σ) en una distribución normal estándar Z?",
      "opciones": [
        "μ = 1, σ = 0",
        "μ = 0, σ = 1",
        "μ = 0, σ = 0",
        "μ = 1, σ = 1"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es el área total bajo la curva de densidad de cualquier distribución normal?",
      "opciones": [
        "0.5",
        "1.0",
        "100",
        "Depende de la desviación estándar σ"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Si un dato X coincide exactamente con la media μ de una distribución normal, ¿cuál es su puntuación estandarizada Z?",
      "opciones": [
        "Z = 1",
        "Z = 0",
        "Z = -1",
        "Z = μ"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "De acuerdo con la regla empírica, ¿qué porcentaje aproximado de los datos cae dentro de ±3 desviaciones estándar (μ ± 3σ)?",
      "opciones": [
        "68.2%",
        "95.4%",
        "99.7%",
        "50.0%"
      ],
      "respuestaCorrecta": 2
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "En la fórmula Z = (X - μ) / σ, ¿qué representa σ?",
      "opciones": [
        "A) La desviación estándar",
        "B) La varianza al cuadrado",
        "C) La mediana"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si el 95% de los datos está dentro de μ ± 2σ en una curva simétrica, ¿cuánto queda en cada cola externa?",
      "opciones": [
        "A) 2.5% en cada cola",
        "B) 5% en cada cola",
        "C) 10% en cada cola"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
