export default {
  vista: "redisenada",
  titulo: "La Integral Definida y el Teorema Fundamental del Cálculo",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Integral",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/int-defin-teorema-find.jpg",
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
    "Teorema Fundamental",
    "Regla de Barrow",
    "Área bajo la curva",
    "Matemáticas",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Integral / Integral definida, Regla de Barrow y acumulación de magnitudes",
  objetivoAprendizaje: "Relacionar la antiderivada con el cálculo exacto del área bajo una curva mediante el Teorema Fundamental del Cálculo para determinar cantidades acumuladas en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/int-defin-teorema-find.jpg"
        alt="Cálculo Integral: fórmula de la integral definida y componentes clave"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      La <strong class="text-fuchsia-800">integral definida</strong> permite calcular el efecto acumulado de una tasa de cambio continua en un intervalo <code>[a, b]</code> (distancia, megabytes descargados o trabajo físico), conectando derivación e integración mediante el <strong class="text-violet-800">Teorema Fundamental del Cálculo</strong> y la <strong class="text-cyan-800">Regla de Barrow</strong>.
    </p>
    <p>
      Su evaluación sigue <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) - F(a)</span>. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "crzLWjZaJV4",
  videoTitulo: "Integral definida, teorema fundamental y regla de Barrow para la PAU de Matemáticas II",
  urlVideo: "https://www.youtube.com/embed/crzLWjZaJV4",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · ∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) - F(a) · Regla de Barrow</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      La Integral Definida y el Teorema Fundamental del Cálculo
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Comprende la acumulación de magnitudes, domina la Regla de Barrow y evita errores de signo en intervalos.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Suma de Riemann, Área Neta y Propiedades
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>La integral definida representa el límite de sumas de Riemann (<code>Δx → 0</code>) bajo una curva continua <strong>f(x)</strong> en <strong>[a, b]</strong>, midiendo la acumulación neta de una tasa de cambio:</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Área con signo:</strong> Sobre el eje X aporta valor positivo; por debajo (<code>f(x) &lt; 0</code>) resta.</li>
          <li><strong class="text-violet-800">Límites iguales e inversión:</strong> <code>∫<sub>a</sub><sup>a</sup> f(x) dx = 0</code> y <code>∫<sub>a</sub><sup>b</sup> f(x) dx = -∫<sub>b</sub><sup>a</sup> f(x) dx</code>.</li>
          <li><strong class="text-cyan-800">Aditividad:</strong> <code>∫<sub>a</sub><sup>b</sup> f(x) dx = ∫<sub>a</sub><sup>c</sup> f(x) dx + ∫<sub>c</sub><sup>b</sup> f(x) dx</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Teorema Fundamental del Cálculo y Regla de Barrow
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div>
          <p><strong class="text-fuchsia-800">1° Teorema Fundamental:</strong> Si <code>G(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt</code>, entonces <code>G'(x) = f(x)</code>.</p>
        </div>
        <div>
          <p><strong class="text-violet-800">2° Teorema Fundamental (Regla de Barrow):</strong> Si <code>F'(x) = f(x)</code>, entonces:</p>
          <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
            ∫<sub>a</sub><sup>b</sup> f(x) dx = [ F(x) ]<sub>a</sub><sup>b</sup> = F(b) - F(a)
          </div>
          <p class="text-[11px] text-slate-600">La constante <code>+ C</code> se cancela al restar <code>(F(b) + C) - (F(a) + C) = F(b) - F(a)</code>.</p>
        </div>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Simetría y Valor Medio Integral
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Simetría en [-a, a]:</strong> Si <code>f</code> es impar, <code>∫<sub>-a</sub><sup>a</sup> f(x) dx = 0</code>; si es par, equivale a <code>2 · ∫<sub>0</sub><sup>a</sup> f(x) dx</code>.</li>
          <li><strong class="text-violet-800">Valor promedio:</strong> <code>f<sub>prom</sub> = [1 / (b - a)] · ∫<sub>a</sub><sup>b</sup> f(x) dx</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Errores Frecuentes a Evitar
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Resta en Barrow:</strong> Siempre es <code>F(b) - F(a)</code>, cuidando paréntesis al restar <code>F(a)</code>.</li>
          <li><strong class="text-violet-800">Sin "+ C":</strong> Una integral definida evaluada en límites numéricos entrega un valor numérico, no una familia con <code>+ C</code>.</li>
          <li><strong class="text-cyan-800">Área geométrica total:</strong> Si la curva cruza el eje X y buscas área positiva total, separa tramos y suma valores absolutos.</li>
        </ul>
      </div>
    </details>
  </div>

  <!-- 5 EJERCICIOS INTERACTIVOS CON 5 FORMATOS DISTINTOS -->
  <div class="max-w-xl mx-auto space-y-3 pt-2 border-t-2 border-violet-200" data-practica-interactiva="integral-definida">
    <h4 class="font-bold text-sm text-slate-900 text-center">
      Práctica Interactiva (5 Formas Distintas de Responder)
    </h4>

    <!-- 1. Opción múltiple -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej1" data-tipo="opcion_multiple">
      <p class="font-bold text-fuchsia-800">1. [Opción múltiple]</p>
      <p>Si <code>f(t)</code> representa la velocidad instantánea de descarga (en MB/s) en función del tiempo <code>t</code>, ¿qué representa la integral definida de <code>f(t)</code> desde <code>t = 0</code> hasta <code>t = 10</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" data-opcion="0" data-correcta="false" data-feedback="Incorrecto. La integral de la tasa de descarga acumula megabytes, no aceleración." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">La aceleración máxima de la red</button>
        <button type="button" data-opcion="1" data-correcta="true" data-feedback="¡Correcto! Integrar una tasa (MB/s) respecto al tiempo acumula el total de MB descargados." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">El total de megabytes (MB) descargados en esos 10 segundos</button>
        <button type="button" data-opcion="2" data-correcta="false" data-feedback="Incorrecto. Revisa el concepto de acumulación de magnitudes." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">El tiempo promedio de latencia</button>
        <button type="button" data-opcion="3" data-correcta="false" data-feedback="Incorrecto. No mide pérdida de paquetes." class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">La tasa de pérdida de paquetes</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej2" data-tipo="ordenar">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para calcular una integral definida mediante la Regla de Barrow:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="b3" data-ans="3" aria-label="Orden paso 3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Restar el valor evaluado en el límite inferior al superior: <code>F(b) - F(a)</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="b1" data-ans="1" aria-label="Orden paso 1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Hallar una antiderivada o primitiva <code>F(x)</code> tal que <code>F'(x) = f(x)</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-paso="b2" data-ans="2" aria-label="Orden paso 2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar <code>F(x)</code> en el límite superior <code>b</code> y en el límite inferior <code>a</code>.</span></div>
      </div>
      <button type="button" data-accion="verificar-orden" data-ok="¡Orden correcto (1, 2, 3)!" data-err="Revisa el orden e inténtalo de nuevo." class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej3" data-tipo="verdadero_falso">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si <code>G(x) = ∫<sub>0</sub><sup>x</sup> cos(t) dt</code>, entonces su derivada respecto a <code>x</code> es <code>G'(x) = cos(x)</code>.</p>
      <div class="flex gap-2">
        <button type="button" data-opcion="0" data-correcta="true" data-feedback="¡Correcto! Por el Primer Teorema Fundamental del Cálculo, la derivada de ∫_a^x f(t) dt es f(x)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" data-opcion="1" data-correcta="false" data-feedback="Incorrecto. Derivar ∫_0^x cos(t) dt respecto a x da cos(x)." class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej4" data-tipo="relacionar">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la propiedad o fórmula correspondiente a cada expresión:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Regla de Barrow:</span>
          <select data-concepto="Regla de Barrow" data-ans="a" aria-label="Relacionar Regla de Barrow" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">∫_a^b f(x) dx = F(b) - F(a)</option>
            <option value="b">∫_a^a f(x) dx = 0</option>
            <option value="c">∫_-3^3 x³ dx = 0 por simetría impar</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Límites iguales:</span>
          <select data-concepto="Límites iguales" data-ans="b" aria-label="Relacionar Límites iguales" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">∫_a^b f(x) dx = F(b) - F(a)</option>
            <option value="b">∫_a^a f(x) dx = 0</option>
            <option value="c">∫_-3^3 x³ dx = 0 por simetría impar</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Simetría impar:</span>
          <select data-concepto="Simetría impar" data-ans="c" aria-label="Relacionar Simetría impar" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">∫_a^b f(x) dx = F(b) - F(a)</option>
            <option value="b">∫_a^a f(x) dx = 0</option>
            <option value="c">∫_-3^3 x³ dx = 0 por simetría impar</option>
          </select>
        </div>
      </div>
      <button type="button" data-accion="verificar-relacionar" data-ok="¡Excelente! Todas las relaciones coinciden." data-err="Al menos una relación es incorrecta." class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700" data-ejercicio="ej5" data-tipo="completar">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>¿Cuál es el valor de la integral definida <code>∫<sub>2</sub><sup>2</sup> (5x⁴ - 3x + 1) dx</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" data-ans="0" placeholder="Escribe el número..." aria-label="Valor de integral con límites iguales" class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" data-accion="verificar-completar" data-ok="¡Correcto! Cuando los límites superior e inferior son iguales, ∫_a^a f(x) dx = 0." data-err="Inténtalo de nuevo (observa los límites inferior y superior)." class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="practice-answer-feedback text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Si f(t) representa la velocidad instantánea de descarga (en MB/s) en función del tiempo t, ¿qué representa la integral definida de f(t) desde t = 0 hasta t = 10?",
  opciones: [
    "La aceleración máxima de la red",
    "El total de megabytes (MB) descargados en esos 10 segundos",
    "El tiempo promedio de latencia",
    "La tasa de pérdida de paquetes"
  ],
  respuestaCorrecta: 1,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si f(t) representa la velocidad instantánea de descarga (en MB/s) en función del tiempo t, ¿qué representa la integral definida de f(t) desde t = 0 hasta t = 10?",
      "opciones": [
        "La aceleración máxima de la red",
        "El total de megabytes (MB) descargados en esos 10 segundos",
        "El tiempo promedio de latencia",
        "La tasa de pérdida de paquetes"
      ],
      "respuestaCorrecta": 1
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para calcular una integral definida con la Regla de Barrow",
      "instrucciones": "Ordena el procedimiento de evaluación en [a, b].",
      "items": [
        { "id": "b3", "texto": "Restar el valor evaluado en el límite inferior al superior: F(b) - F(a)." },
        { "id": "b1", "texto": "Hallar una antiderivada o primitiva F(x) tal que F'(x) = f(x)." },
        { "id": "b2", "texto": "Evaluar F(x) en el límite superior b y en el límite inferior a." }
      ],
      "respuestaCorrecta": ["b1", "b2", "b3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si G(x) = ∫₀ˣ cos(t) dt, su derivada respecto a x es G'(x) = cos(x).",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada expresión con su propiedad o resultado:",
      "pares": [
        { "concepto": "Regla de Barrow", "definicion": "∫_a^b f(x) dx = F(b) - F(a)" },
        { "concepto": "Límites iguales", "definicion": "∫_a^a f(x) dx = 0" },
        { "concepto": "Simetría impar", "definicion": "∫_-3^3 x³ dx = 0 por simetría impar" }
      ],
      "respuestaCorrecta": {
        "Regla de Barrow": "∫_a^b f(x) dx = F(b) - F(a)",
        "Límites iguales": "∫_a^a f(x) dx = 0",
        "Simetría impar": "∫_-3^3 x³ dx = 0 por simetría impar"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] ¿Cuál es el valor de la integral definida ∫₂² (5x⁴ - 3x + 1) dx?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "0"
    }
  ],
  quiz: [
    {
      "pregunta": "Si f(t) representa la velocidad instantánea de descarga (en MB/s) en función del tiempo t, ¿qué representa la integral definida de f(t) desde t = 0 hasta t = 10?",
      "opciones": [
        "La aceleración máxima de la red",
        "El total de megabytes (MB) descargados en esos 10 segundos",
        "El tiempo promedio de latencia",
        "La tasa de pérdida de paquetes"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es el valor de la integral definida ∫ₐᵃ f(x) dx cuando los límites de integración inferior y superior son iguales?",
      "opciones": [
        "1",
        "0",
        "f(a)",
        "2f(a)"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Según el Segundo Teorema Fundamental del Cálculo (Regla de Barrow), ¿cómo se evalúa ∫ₐᵇ f(x) dx si F(x) es una primitiva de f(x)?",
      "opciones": [
        "F(a) - F(b)",
        "F(b) - F(a)",
        "F(b) + F(a) + C",
        "f'(b) - f'(a)"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Aplicando la propiedad de simetría en intervalos [-a, a], ¿cuál es el valor inmediato de ∫₋₃³ x³ dx sin necesidad de hacer cálculos extensos?",
      "opciones": [
        "162",
        "0 (porque f(x) = x³ es una función impar en un intervalo simétrico)",
        "27",
        "-81"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Si se define la función acumulada G(x) = ∫₀ˣ cos(t) dt, ¿cuál es su derivada G'(x) según el Primer Teorema Fundamental del Cálculo?",
      "opciones": [
        "sen(x)",
        "cos(x)",
        "-sen(x)",
        "cos(x) - 1"
      ],
      "respuestaCorrecta": 1
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "Si f(t) es la velocidad de descarga en MB/s, ¿qué representa su integral de t=0 a t=10?",
      "opciones": [
        "A) La aceleración de la red",
        "B) El total de megabytes descargados",
        "C) La latencia promedio"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "Según la Regla de Barrow, ¿a qué equivale ∫ₐᵇ f(x)dx si F'(x) = f(x)?",
      "opciones": [
        "A) F(a) + F(b)",
        "B) F(b) - F(a)",
        "C) f(b) - f(a)"
      ],
      "respuestaCorrecta": 1
    },
    {
      "pregunta": "¿Cuál es el valor de la integral definida ∫ₐᵃ f(x)dx cuando los límites inferior y superior son iguales?",
      "opciones": [
        "A) 1",
        "B) 0",
        "C) f(a)"
      ],
      "respuestaCorrecta": 1
    }
  ]
};
