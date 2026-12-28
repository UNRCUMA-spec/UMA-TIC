export default {
  vista: "redisenada",
  titulo: "Segunda Derivada, Concavidad y Puntos de Inflexión",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "9 min",
  nivel: "Intermedio",
  formato: "Video",
  imagenTitulo: "assets/visuales/matematicas/concavidad-orden.jpg",
  temaColor: {
    "primario": "fuchsia",
    "secundario": "violet",
    "acento": "cyan",
    "destacado": "amber",
    "gradienteFondo": "from-fuchsia-50 via-violet-50 to-cyan-50",
    "bordePrincipal": "border-fuchsia-400"
  },
  tags: [
    "Cálculo Diferencial",
    "Segunda Derivada",
    "Concavidad",
    "Puntos de Inflexión",
    "Curvas",
    "TIC"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Criterio de la segunda derivada, concavidad y puntos de inflexión",
  objetivoAprendizaje: "Determinar la concavidad de una curva y localizar puntos de inflexión usando la segunda derivada en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-3.5 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-sm">
    <div class="w-full overflow-hidden rounded-lg border-2 border-fuchsia-300 bg-slate-900">
      <img
        src="assets/visuales/matematicas/concavidad-orden.jpg"
        alt="Concavidad hacia abajo, concavidad hacia arriba y punto de inflexión"
        class="w-full h-36 sm:h-40 object-cover"
      />
    </div>
    <p>
      Mientras la primera derivada indica si una función crece o decrece, la <strong class="text-fuchsia-800">segunda derivada f''(x)</strong> describe cómo cambia esa pendiente y define la <strong class="text-violet-800">concavidad</strong>.
    </p>
    <p>
      Los cambios de concavidad marcan los <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">puntos de inflexión</span>, clave para analizar curvas de crecimiento, aceleración y comportamiento de funciones. Revisa los acordeones y completa los 5 ejercicios interactivos:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "ZEAPl6VN4JU",
  videoTitulo: "Continuidad de una función | Ejemplo 1",
  urlVideo: "https://www.youtube.com/embed/ZEAPl6VN4JU",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-5 shadow-sm">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · f''(x) &gt; 0 · f''(x) &lt; 0 · Inflexión</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Segunda Derivada, Concavidad y Puntos de Inflexión
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Interpreta el signo de f''(x) para clasificar concavidades hacia arriba o hacia abajo, extremos locales y puntos de inflexión.
    </p>
  </div>

  <!-- TEORÍA EN ACORDEONES (SIN VIDEO DUPLICADO) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">1</span>
          Signo de f''(x) y Concavidad
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <p>
          Si <code>f''(x) &gt; 0</code> en un intervalo, la pendiente <code>f'(x)</code> es creciente y la curva es <strong class="text-fuchsia-800">cóncava hacia arriba</strong>. Si <code>f''(x) &lt; 0</code> en un intervalo, la pendiente <code>f'(x)</code> es decreciente y la curva es <strong class="text-violet-800">cóncava hacia abajo</strong>.
        </p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Puntos de Inflexión
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>
          Ocurren en puntos del dominio donde la gráfica continua cambia de concavidad (por ejemplo, de cóncava hacia arriba a cóncava hacia abajo o viceversa), donde <code>f''(x)</code> cambia de signo.
        </p>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300">3</span>
          Criterio de la Segunda Derivada para Extremos
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2 leading-relaxed">
        <ul class="list-disc pl-4 space-y-1.5">
          <li>Si <code>f'(x₀) = 0</code> y <code>f''(x₀) &gt; 0</code>, hay un <strong class="text-fuchsia-800">mínimo local</strong> en <code>x₀</code>.</li>
          <li>Si <code>f'(x₀) = 0</code> y <code>f''(x₀) &lt; 0</code>, hay un <strong class="text-violet-800">máximo local</strong> en <code>x₀</code>.</li>
        </ul>
      </div>
    </details>

    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-amber-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">4</span>
          Ejemplo de Derivadas de Orden Superior
        </span>
        <i class="fas fa-chevron-down text-xs text-amber-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2 leading-relaxed">
        <p>
          Para <code>f(x) = x³</code>, la primera derivada es <code>f'(x) = 3x²</code> y la segunda derivada es <code>f''(x) = 6x</code>. Así, <code>f''(x) &lt; 0</code> para <code>x &lt; 0</code> (cóncava hacia abajo) y <code>f''(x) &gt; 0</code> para <code>x &gt; 0</code> (cóncava hacia arriba), con cambio en <code>x = 0</code>.
        </p>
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
      <p>Si en un punto crítico <code>x₀</code> se cumple <code>f'(x₀) = 0</code> y <code>f''(x₀) &gt; 0</code>, ¿qué tipo de extremo local hay en <code>x₀</code>?</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! Con f\'\'(x₀) > 0 la curva es cóncava hacia arriba y tiene un mínimo local.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Un mínimo local</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Un máximo local ocurre cuando f\'\'(x₀) < 0.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Un máximo local</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. Revisa el criterio de la segunda derivada.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Una asíntota vertical</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. No corresponde a una discontinuidad.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-fuchsia-50 text-left">Un punto de discontinuidad</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 2. Arrastrar y soltar / Ordenar pasos -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-violet-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-violet-800">2. [Ordenar pasos — Arrastrar y soltar]</p>
      <p>Asigna el número de orden (1 al 3) para analizar concavidad y puntos de inflexión:</p>
      <div class="space-y-1.5">
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="3" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Evaluar el signo de <code>f''(x)</code> en cada intervalo para determinar concavidad y puntos de inflexión.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="1" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Calcular la primera derivada <code>f'(x)</code> y posteriormente la segunda derivada <code>f''(x)</code>.</span></div>
        <div class="flex items-center gap-2"><input type="number" min="1" max="3" data-ans="2" class="w-12 px-2 py-1 border rounded border-violet-300 text-center" /><span>Hallar los valores donde <code>f''(x) = 0</code> o no está definida.</span></div>
      </div>
      <button type="button" onclick="const inputs=[...this.previousElementSibling.querySelectorAll('input')]; const ok=inputs.every(i=>i.value===i.dataset.ans); this.nextElementSibling.textContent=ok?'¡Orden correcto (1, 2, 3)!':'Revisa el orden e inténtalo de nuevo.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700">Verificar orden</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 3. Verdadero o Falso -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-cyan-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-cyan-800">3. [Verdadero o Falso]</p>
      <p>Si <code>f''(x) &lt; 0</code> en un intervalo, la gráfica de la función es <strong>cóncava hacia abajo</strong>.</p>
      <div class="flex gap-2">
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='¡Correcto! Cuando f\'\'(x) < 0 la curva es cóncava hacia abajo.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-emerald-700'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Verdadero</button>
        <button type="button" onclick="this.parentElement.nextElementSibling.textContent='Incorrecto. f\'\'(x) < 0 indica concavidad hacia abajo.'; this.parentElement.nextElementSibling.className='text-xs font-semibold text-rose-600'" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-cyan-50">Falso</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 4. Relacionar columnas -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-amber-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-amber-800">4. [Relacionar columnas]</p>
      <p>Selecciona la interpretación correcta para cada condición:</p>
      <div class="space-y-2">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">f''(x) &gt; 0:</span>
          <select data-ans="a" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cóncava hacia arriba (pendiente creciente)</option>
            <option value="b">Cóncava hacia abajo (pendiente decreciente)</option>
            <option value="c">Cambio en el sentido de concavidad de la curva</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">f''(x) &lt; 0:</span>
          <select data-ans="b" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cóncava hacia arriba (pendiente creciente)</option>
            <option value="b">Cóncava hacia abajo (pendiente decreciente)</option>
            <option value="c">Cambio en el sentido de concavidad de la curva</option>
          </select>
        </div>
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
          <span class="font-semibold">Punto de inflexión:</span>
          <select data-ans="c" class="border border-amber-300 rounded px-2 py-1 text-xs">
            <option value="">Selecciona...</option>
            <option value="a">Cóncava hacia arriba (pendiente creciente)</option>
            <option value="b">Cóncava hacia abajo (pendiente decreciente)</option>
            <option value="c">Cambio en el sentido de concavidad de la curva</option>
          </select>
        </div>
      </div>
      <button type="button" onclick="const sels=[...this.previousElementSibling.querySelectorAll('select')]; const ok=sels.every(s=>s.value===s.dataset.ans); this.nextElementSibling.textContent=ok?'¡Excelente! Todas las relaciones coinciden.':'Al menos una relación es incorrecta.'; this.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-amber-500 text-white font-semibold hover:bg-amber-600">Verificar relaciones</button>
      <p class="text-xs font-semibold"></p>
    </div>

    <!-- 5. Completar respuesta corta -->
    <div class="bg-white p-3.5 rounded-xl border-2 border-fuchsia-300 shadow-sm space-y-2 text-xs text-slate-700">
      <p class="font-bold text-fuchsia-800">5. [Completar respuesta corta]</p>
      <p>Si <code>f(x) = x³</code>, ¿cuál es el coeficiente de <code>x</code> en su segunda derivada <code>f''(x) = ?x</code>?</p>
      <div class="flex items-center gap-2">
        <input type="text" placeholder="Escribe el número..." class="w-36 px-2.5 py-1 border rounded-lg border-fuchsia-300 text-xs" />
        <button type="button" onclick="const val=this.previousElementSibling.value.trim(); const ok=(val==='6'); this.parentElement.nextElementSibling.textContent=ok?'¡Correcto! f\'(x) = 3x² y f\'\'(x) = 6x.':'Inténtalo de nuevo (deriva 3x² respecto a x).'; this.parentElement.nextElementSibling.className=ok?'text-xs font-semibold text-emerald-700':'text-xs font-semibold text-rose-600'" class="px-3 py-1 rounded-lg bg-fuchsia-600 text-white font-semibold hover:bg-fuchsia-700">Comprobar</button>
      </div>
      <p class="text-xs font-semibold"></p>
    </div>
  </div>
</div>`,
  ejercicioPregunta: "Si en un punto crítico x₀ se cumple f'(x₀) = 0 y f''(x₀) > 0, ¿qué tipo de extremo local hay en x₀?",
  opciones: [
    "Un mínimo local",
    "Un máximo local",
    "Una asíntota vertical",
    "Un punto de discontinuidad"
  ],
  respuestaCorrecta: 0,
  ejercicios: [
    {
      "id": "ej1",
      "tipo": "opcion_multiple",
      "pregunta": "1. [Opción múltiple] Si en un punto crítico x₀ se cumple f'(x₀) = 0 y f''(x₀) > 0, ¿qué tipo de extremo local hay en x₀?",
      "opciones": [
        "Un mínimo local",
        "Un máximo local",
        "Una asíntota vertical",
        "Un punto de discontinuidad"
      ],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej2",
      "tipo": "ordenar",
      "titulo": "2. [Arrastrar y soltar] Ordena los pasos para analizar concavidad e inflexión",
      "instrucciones": "Ordena el procedimiento usando la segunda derivada.",
      "items": [
        { "id": "d3", "texto": "Evaluar el signo de f''(x) en cada intervalo para determinar concavidad y puntos de inflexión." },
        { "id": "d1", "texto": "Calcular la primera derivada f'(x) y posteriormente la segunda derivada f''(x)." },
        { "id": "d2", "texto": "Hallar los valores donde f''(x) = 0 o no está definida." }
      ],
      "respuestaCorrecta": ["d1", "d2", "d3"]
    },
    {
      "id": "ej3",
      "tipo": "verdadero_falso",
      "pregunta": "3. [Verdadero o Falso] Si f''(x) < 0 en un intervalo, la gráfica de la función es cóncava hacia abajo.",
      "opciones": ["Verdadero", "Falso"],
      "respuestaCorrecta": 0
    },
    {
      "id": "ej4",
      "tipo": "relacionar",
      "pregunta": "4. [Relacionar columnas] Relaciona cada condición con su interpretación:",
      "pares": [
        { "concepto": "f''(x) > 0", "definicion": "Cóncava hacia arriba (pendiente creciente)" },
        { "concepto": "f''(x) < 0", "definicion": "Cóncava hacia abajo (pendiente decreciente)" },
        { "concepto": "Punto de inflexión", "definicion": "Cambio en el sentido de concavidad de la curva" }
      ],
      "respuestaCorrecta": {
        "f''(x) > 0": "Cóncava hacia arriba (pendiente creciente)",
        "f''(x) < 0": "Cóncava hacia abajo (pendiente decreciente)",
        "Punto de inflexión": "Cambio en el sentido de concavidad de la curva"
      }
    },
    {
      "id": "ej5",
      "tipo": "completar",
      "pregunta": "5. [Completar respuesta corta] Si f(x) = x³, ¿cuál es el coeficiente de x en su segunda derivada f''(x) = ?x?",
      "placeholder": "Escribe solo el número...",
      "respuestaCorrecta": "6"
    }
  ],
  quiz: [
    {
      "pregunta": "Si en un punto crítico x₀ se cumple f'(x₀) = 0 y f''(x₀) > 0, ¿qué tipo de extremo local hay en x₀?",
      "opciones": [
        "Un mínimo local",
        "Un máximo local",
        "Una asíntota vertical",
        "Un punto de discontinuidad"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "¿Qué caracteriza a un punto de inflexión de una función continua?",
      "opciones": [
        "Un cambio en el sentido de concavidad de la curva",
        "Que la función valga cero",
        "Que no exista la primera derivada",
        "Una asíntota horizontal"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si f''(x) < 0 en un intervalo, la gráfica es:",
      "opciones": [
        "Cóncava hacia abajo",
        "Cóncava hacia arriba",
        "Constante",
        "Discontinua"
      ],
      "respuestaCorrecta": 0
    }
  ],
  cuestionarioAutoevaluacion: [
    {
      "pregunta": "La segunda derivada de f(x) = x³ es:",
      "opciones": [
        "A) 6x",
        "B) 3x²",
        "C) 6"
      ],
      "respuestaCorrecta": 0
    },
    {
      "pregunta": "Si f'(x₀) = 0 y f''(x₀) < 0, hay:",
      "opciones": [
        "A) Máximo local",
        "B) Mínimo local",
        "C) Raíz doble"
      ],
      "respuestaCorrecta": 0
    }
  ]
};
