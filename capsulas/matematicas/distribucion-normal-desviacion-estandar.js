export default {
  id: 44,
  idOriginalReferencia: 20,
  vista: "redisenada",
  titulo: "Distribución Normal, Media y Desviación Estándar",
  area: "Matemáticas y ciencias básicas",
  subarea: "Probabilidad y Estadística",
  duracion: "9 min",
  nivel: "Básico",
  formato: "Video",
  tags: [
    "Probabilidad y Estadística",
    "Distribución Normal",
    "Desviación Estándar",
    "Analítica"
  ],
  competenciaTemaCentral: "Probabilidad y Estadística / Distribución normal N(μ, σ²), estandarización Z y regla empírica",
  objetivoAprendizaje: "Interpretar los parámetros de media y desviación estándar en una distribución normal, estandarizar puntuaciones Z y aplicar la regla empírica en un lapso de 9 minutos.",
  explicacion: "La distribución normal o campana de Gauss modela fenómenos continuos simétricos alrededor de su media μ, con dispersión controlada por la desviación estándar σ. Su importancia en ciencia de datos y TIC radica en el Teorema del Límite Central. Explora sus fundamentos, herramientas y consejos clave desplegando cada sección:",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "NGfFT29rNbs",
  videoTitulo: "Distribución Normal, Media y Desviación Estándar",
  urlVideo: "https://youtu.be/NGfFT29rNbs?si=lX4hALQNTVItNPnT",
  recursoHtml: `<div class="bg-amber-50 p-6 rounded-xl border border-amber-200 space-y-4">
  <div class="text-center space-y-2">
    <i class="fas fa-bell-concierge text-4xl text-vino-800"></i>
    <h4 class="font-bold text-slate-800 text-base">Guía Interactiva en N(μ, σ²)</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar los conceptos, fórmulas y consejos clave</p>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Parámetros y Propiedades -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">1</span>
          Parámetros (μ, σ) y Propiedades Esenciales
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Media (μ):</strong> Define el centro de simetría y el punto más alto de la campana. En una distribución normal ideal, la media, la mediana y la moda coinciden exactamente.</li>
          <li><strong>Desviación estándar (σ) y varianza (σ²):</strong> Controlan el ancho y la altura de la curva. Un valor pequeño de σ concentra los datos cerca del centro (curva alta y estrecha); un valor grande dispersa los datos hacia los extremos (curva baja y ancha).</li>
          <li><strong>Área bajo la curva:</strong> La probabilidad total bajo la función de densidad siempre es igual a <strong>1 (100%)</strong>. La curva es asintótica al eje horizontal: sus colas se acercan al cero sin tocarlo nunca.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Estandarización Z -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">2</span>
          Estandarización Z = (X - μ) / σ
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2.5 leading-relaxed">
        <p>Convierte cualquier distribución normal N(μ, σ²) a la <strong>distribución normal estándar N(0, 1)</strong>, donde μ = 0 y σ = 1:</p>
        <div class="bg-amber-50/70 p-2 rounded border border-amber-200 text-center font-mono text-sm font-bold text-vino-900">
          Z = (X - μ) / σ
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Interpretación directa:</strong> El valor de Z indica exactamente a cuántas desviaciones estándar se encuentra un dato X respecto al promedio.</li>
          <li><strong>Signo de Z:</strong> Un Z positivo indica un valor por encima de la media; un Z negativo indica un valor por debajo de la media.</li>
          <li><strong>Comparabilidad:</strong> Permite comparar métricas con unidades distintas (por ejemplo, latencia de red en ms contra uso de CPU en porcentaje).</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3: Regla Empírica -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">3</span>
          Regla Empírica (68 - 95 - 99.7)
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-3 leading-relaxed">
        <p>Permite estimar rápidamente la dispersión de los datos e identificar <strong>valores atípicos (outliers)</strong> en métricas de latencia de red o tiempos de respuesta de servidores sin necesidad de tablas estadísticas:</p>
        <div class="grid grid-cols-3 gap-2 text-center">
          <div class="bg-amber-50/60 p-2.5 rounded-lg border border-amber-200">
            <strong>μ ± 1σ</strong><br>
            <span class="text-vino-900 font-bold">68.27%</span><br>
            <span class="text-[11px] text-slate-500">Comportamiento habitual</span>
          </div>
          <div class="bg-amber-50/60 p-2.5 rounded-lg border border-amber-200">
            <strong>μ ± 2σ</strong><br>
            <span class="text-vino-900 font-bold">95.45%</span><br>
            <span class="text-[11px] text-slate-500">Rango normal amplio</span>
          </div>
          <div class="bg-amber-50/60 p-2.5 rounded-lg border border-amber-200">
            <strong>μ ± 3σ</strong><br>
            <span class="text-vino-900 font-bold">99.73%</span><br>
            <span class="text-[11px] text-slate-500">Umbral de outliers</span>
          </div>
        </div>
      </div>
    </details>

    <!-- Acordeón 4: Consejos Clave y Errores Frecuentes -->
    <details class="group bg-white rounded-lg border border-amber-200 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-amber-100/50 transition-colors list-none">
        <span class="flex items-center gap-2">
          <span class="bg-vino-800 text-white text-xs font-bold px-2 py-0.5 rounded">4</span>
          Consejos Clave para Evitar Errores
        </span>
        <i class="fas fa-chevron-down text-xs text-vino-800 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2 text-xs text-slate-700 border-t border-amber-100 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>No confundir σ con σ²:</strong> La notación se escribe N(μ, σ²) usando la varianza, pero en la fórmula Z = (X - μ) / σ siempre se divide entre la <strong>desviación estándar (σ)</strong>.</li>
          <li><strong>Pensar en áreas, no en alturas:</strong> En variables continuas, la probabilidad de un punto exacto P(X = a) es 0; siempre se calcula como un área en un intervalo P(a &lt; X &lt; b).</li>
          <li><strong>Simetría en las colas:</strong> Como cada mitad vale 0.5 (50%), si el 95% está dentro de ±2σ, el 5% restante se reparte en <strong>2.5%</strong> en la cola izquierda (Z &lt; -2) y <strong>2.5%</strong> en la derecha (Z &gt; 2).</li>
          <li><strong>Verificar simetría antes de aplicar:</strong> Si los datos tienen sesgo fuerte (como tiempos de espera con fallos de red), la regla empírica subestimará los extremos; en esos casos se emplea el Teorema de Chebyshev.</li>
          <li><strong>Alertas en monitoreo TIC:</strong> Configurar umbrales de alerta en <strong>μ + 3σ</strong> reduce falsos positivos, pues menos del 0.15% de las operaciones normales superan ese límite por azar.</li>
        </ul>
      </div>
    </details>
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
  quiz: [
    {
      pregunta: "En una distribución normal estándar, ¿qué porcentaje aproximado de los datos se encuentra dentro de ±2 desviaciones estándar respecto a la media?",
      opciones: [
        "68%",
        "95%",
        "50%",
        "99.7%"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Qué valores tienen la media (μ) y la desviación estándar (σ) en una distribución normal estándar Z?",
      opciones: [
        "μ = 1, σ = 0",
        "μ = 0, σ = 1",
        "μ = 0, σ = 0",
        "μ = 1, σ = 1"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "¿Cuál es el área total bajo la curva de densidad de cualquier distribución normal?",
      opciones: [
        "0.5",
        "1.0",
        "100",
        "Depende de la desviación estándar σ"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "Si un dato X coincide exactamente con la media μ de una distribución normal, ¿cuál es su puntuación estandarizada Z?",
      opciones: [
        "Z = 1",
        "Z = 0",
        "Z = -1",
        "Z = μ"
      ],
      respuestaCorrecta: 1
    },
    {
      pregunta: "De acuerdo con la regla empírica, ¿qué porcentaje aproximado de los datos cae dentro de ±3 desviaciones estándar (μ ± 3σ)?",
      opciones: [
        "68.2%",
        "95.4%",
        "99.7%",
        "50.0%"
      ],
      respuestaCorrecta: 2
    }
  ]
};