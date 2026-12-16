export default {
  id: 38,
  idOriginalReferencia: 14,
  vista: "redisenada",
  titulo: "Regla de la Cadena y Optimización de Funciones",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Diferencial",
  duracion: "9 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Cálculo Diferencial",
    "Regla de la Cadena",
    "Máximos y Mínimos",
    "Derivadas",
    "Optimización"
  ],
  competenciaTemaCentral: "Cálculo Diferencial / Derivación de funciones compuestas y criterios de extremos locales",
  objetivoAprendizaje: "Aplicar la regla de la cadena para derivar funciones compuestas y utilizar los criterios de la primera y segunda derivada para hallar máximos y mínimos locales en un lapso de 9 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      Cuando una variable depende de una función intermedia, la <strong class="text-fuchsia-800">Regla de la Cadena</strong> calcula su tasa de cambio total derivando de afuera hacia adentro: <strong class="text-violet-800">d/dx [f(g(x))] = f'(g(x)) · g'(x)</strong>.
    </p>
    <p>
      Para optimizar procesos en ingeniería, combinamos esta derivada con los <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">criterios de primera y segunda derivada</span> para hallar máximos y mínimos locales. Explora cada bloque interactivo:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "R5ajzeW0rj0",
  videoTitulo: "Derivadas REGLA DE LA CADENA Explicada Paso a Paso — Los Profes de Ciencias",
  urlVideo: "https://youtu.be",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · d/dx [f(g(x))] · Extremos Locales</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Regla de la Cadena y Optimización de Funciones
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para derivar funciones anidadas y localizar máximos y mínimos mediante concavidad.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-chart-line text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Derivación Compuesta y Criterios</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar la regla de derivación, los criterios de concavidad y los trucos prácticos</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Regla de la Cadena -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Regla de la Cadena (De Izquierda a Derecha)
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Si <strong>y = f(u)</strong> y <strong>u = g(x)</strong>, se deriva primero la función exterior (manteniendo intacto lo de adentro) y se multiplica por la derivada de la función interior:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          d/dx [ f(g(x)) ] = f'(g(x)) · g'(x)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Potencia compuesta [g(x)]ⁿ:</strong> Baja el exponente <strong>n</strong>, resta 1 al exponente y multiplica por <strong>g'(x)</strong>: <code>n · [g(x)]ⁿ⁻¹ · g'(x)</code>.</li>
          <li><strong class="text-violet-800">Exponencial e<sup>g(x)</sup>:</strong> Se escribe exactamente igual y se multiplica por la derivada del exponente: <code>e<sup>g(x)</sup> · g'(x)</code>.</li>
          <li><strong class="text-cyan-800">Logaritmo natural ln(g(x)):</strong> Equivale a la derivada de lo de adentro dividida entre la función original sin derivar: <code>g'(x) / g(x)</code>.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Optimización y Criterios de Extremos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          Optimización: Puntos Críticos y Segunda Derivada
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Para encontrar el valor máximo o mínimo de una función derivable <strong>f(x)</strong> sigue estos dos pasos:</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 my-1">
          <div class="bg-amber-50/90 p-2.5 rounded-lg border-2 border-amber-300">
            <strong class="text-amber-900 block mb-0.5">Mínimo Local (Valle ∪)</strong>
            Si <strong>f'(c) = 0</strong> y <span class="font-mono font-bold text-fuchsia-800">f''(c) &gt; 0</span>, la curva es cóncava hacia arriba.
          </div>
          <div class="bg-cyan-50/90 p-2.5 rounded-lg border-2 border-cyan-300">
            <strong class="text-cyan-900 block mb-0.5">Máximo Local (Cresta ∩)</strong>
            Si <strong>f'(c) = 0</strong> y <span class="font-mono font-bold text-violet-800">f''(c) &lt; 0</span>, la curva es cóncava hacia abajo.
          </div>
        </div>
        <ul class="list-disc pl-4 space-y-1">
          <li><strong class="text-fuchsia-800">Paso 1 — Puntos Críticos:</strong> Calcula <strong>f'(x)</strong>, iguálala a <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">0</span> y despeja los valores de <em>x = c</em>.</li>
          <li><strong class="text-violet-800">Paso 2 — Clasificación:</strong> Evalúa cada punto crítico <em>c</em> en la segunda derivada <strong>f''(c)</strong> para confirmar si es máximo o mínimo.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Resolver en 9 Minutos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos de Derivación y Reglas de Oro (Meta: 9 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Atajos del video para derivar sin equivocarte</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-violet-800">Reescribe potencias trigonométricas:</strong> Antes de derivar <code>sen²(3x)</code>, escríbela como <code>[sen(3x)]²</code>; así ves al instante que la capa exterior es una potencia al cuadrado.</li>
            <li><strong class="text-cyan-800">Ordena las constantes al frente:</strong> Al multiplicar por la derivada interna (ej. <code>cos(3x) · 3</code>), pasa el número adelante (<code>3·cos(3x)</code>) para no confundirlo con el ángulo.</li>
            <li><strong class="text-amber-800">Usa paréntesis al derivar productos internos:</strong> Si el exponente o argumento es un producto (como <code>e<sup>x·cos(x)</sup></code>), encierra toda su derivada entre paréntesis al multiplicar.</li>
          </ul>
        </div>
        <div class="bg-amber-50/70 p-3 rounded-lg border-2 border-amber-300 space-y-1">
          <strong class="text-amber-950 block">B. Cuidado en Optimización</strong>
          <ul class="list-disc pl-4 space-y-1">
• 
No derives lo de adentro al mismo tiempo: Un error clásico es hacer d/dx[(3x+1)²] = 2(3)². Primero derivas solo el cuadrado dejando (3x+1) intacto, y luego multiplicas por 3.
`,
ejercicioPregunta: "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) > 0, ¿qué presenta la función en x = c?",
opciones: [
"Un máximo local",
"Un mínimo local",
"Una asíntota vertical",
"Una discontinuidad evitable"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "¿Cuál es la derivada de la función compuesta h(x) = (3x + 1)² aplicando la regla de la cadena?",
opciones: [
"6(3x + 1)",
"2(3x + 1)",
"3(3x + 1)²",
"6x + 1"
],
respuestaCorrecta: 0
},
{
pregunta: "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) > 0, ¿qué presenta la función en x = c?",
opciones: [
"Un máximo local",
"Un mínimo local",
"Una asíntota vertical",
"Una discontinuidad evitable"
],
respuestaCorrecta: 1
},
{
pregunta: "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) < 0, ¿qué presenta la función en x = c?",
opciones: [
"Un mínimo local",
"Un máximo local",
"Un punto de inflexión horizontal",
"Una raíz múltiple"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es la derivada de la función exponencial compuesta y = e^(5x)?",
opciones: [
"e^(5x)",
"5 · e^(5x)",
"5x · e^(5x-1)",
"e^5"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es la derivada de la función trigonométrica compuesta y = sen(3x)?",
opciones: [
"cos(3x)",
"-3 · cos(3x)",
"3 · cos(3x)",
"3 · sen(3x)"
],
respuestaCorrecta: 2
}
],
quiz: [
{
pregunta: "¿Cuál es la derivada de la función compuesta h(x) = (3x + 1)² aplicando la regla de la cadena?",
opciones: [
"6(3x + 1)",
"2(3x + 1)",
"3(3x + 1)²",
"6x + 1"
],
respuestaCorrecta: 0
},
{
pregunta: "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) > 0, ¿qué presenta la función en x = c?",
opciones: [
"Un máximo local",
"Un mínimo local",
"Una asíntota vertical",
"Una discontinuidad evitable"
],
respuestaCorrecta: 1
},
{
pregunta: "Si en un punto crítico x = c se cumple que f'(c) = 0 y f''(c) < 0, ¿qué presenta la función en x = c?",
opciones: [
"Un mínimo local",
"Un máximo local",
"Un punto de inflexión horizontal",
"Una raíz múltiple"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es la derivada de la función exponencial compuesta y = e^(5x)?",
opciones: [
"e^(5x)",
"5 · e^(5x)",
"5x · e^(5x-1)",
"e^5"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es la derivada de la función trigonométrica compuesta y = sen(3x)?",
opciones: [
"cos(3x)",
"-3 · cos(3x)",
"3 · cos(3x)",
"3 · sen(3x)"
],
respuestaCorrecta: 2
}
],
retoPractico: {
tipo: "ordenar",
titulo: "Ordena los pasos para optimizar una función compuesta",
instrucciones: "Arrastra y ordena la secuencia lógica para encontrar el máximo o mínimo de f(g(x)).",
items: [
{ id: "p4", texto: "Evaluar cada punto crítico en f''(c) para clasificar si es máximo (< 0) o mínimo (> 0)." },
{ id: "p1", texto: "Identificar la función exterior f(u) y la función interior u = g(x)." },
{ id: "p3", texto: "Igualar la primera derivada a cero (f'(x) = 0) para hallar los puntos críticos." },
{ id: "p2", texto: "Aplicar la regla de la cadena: f'(g(x)) · g'(x)." }
],
respuestaCorrecta: ["p1", "p2", "p3", "p4"]
}
};