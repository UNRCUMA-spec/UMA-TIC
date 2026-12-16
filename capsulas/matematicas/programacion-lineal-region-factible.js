export default {
  id: 49,
  idOriginalReferencia: 25,
  vista: "redisenada",
  titulo: "Programación Lineal: Función Objetivo, Restricciones y Región Factible",
  area: "Matemáticas y ciencias básicas",
  subarea: "Teoría y Práctica de la Optimización",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  temaColor: {
    primario: "fuchsia",
    secundario: "violet",
    acento: "cyan",
    destacado: "amber",
    gradienteFondo: "from-fuchsia-50 via-violet-50 to-cyan-50",
    bordePrincipal: "border-fuchsia-400"
  },
  tags: [
    "Teoría y Práctica de la Optimización",
    "Programación Lineal",
    "Investigación de Operaciones",
    "Región Factible",
    "Vértices"
  ],
  competenciaTemaCentral: "Teoría y Práctica de la Optimización / Modelado lineal, región factible convexa y teorema de vértices",
  objetivoAprendizaje: "Formular modelos de programación lineal identificando variables de decisión, función objetivo y restricciones para localizar soluciones óptimas en los vértices de la región factible en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      La <strong class="text-fuchsia-800">Programación Lineal</strong> optimiza la asignación de recursos limitados (tiempo de CPU, ancho de banda, horas de producción o presupuesto) mediante un sistema de <strong class="text-violet-800">inecuaciones lineales</strong>.
    </p>
    <p>
      Gracias al <strong class="text-cyan-800">Teorema Fundamental</strong>, no necesitas probar infinitos puntos: la solución óptima siempre se esconde en al menos uno de los <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">vértices</span> de la región factible. Explora cada bloque interactivo:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "ztD1c81GdJ4",
  videoTitulo: "Programación Lineal – Región Factible, Vértices y Función Objetivo | Academia Tetraedro",
  urlVideo: "https://youtu.be/ztD1c81GdJ4?si=PgJ5DtjBGK9uyXCH",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Max / Min Z = Σ cᵢxᵢ · Región Factible</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Programación Lineal: Función Objetivo, Restricciones y Región Factible
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para plantear modelos lineales, graficar recintos y evaluar vértices óptimos.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-sliders text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Modelado y Método Gráfico</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar la estructura canónica, los 3 pasos de resolución y los trucos de examen</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Componentes del Modelo Canónico -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Componentes del Modelo y Teorema Fundamental
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Todo modelo de Programación Lineal se construye a partir de tres elementos estrictamente de <strong class="text-violet-800">primer grado (lineales)</strong>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          Max / Min &nbsp; Z = c₁x₁ + c₂x₂ + ... + cₙxₙ
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Variables de decisión (x<sub>i</sub>):</strong> Incógnitas que controlamos (ej. unidades a fabricar). Cumplen la <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">no negatividad (x<sub>i</sub> ≥ 0)</span>, lo que restringe la gráfica al primer cuadrante.</li>
          <li><strong class="text-violet-800">Restricciones técnicas:</strong> Desigualdades (<strong>≤</strong> o <strong>≥</strong>) que limitan los recursos disponibles. Su intersección forma la <strong class="text-cyan-800">Región Factible</strong> (un polígono convexo).</li>
          <li><strong class="text-cyan-800">Teorema Fundamental:</strong> Si existe una solución óptima finita, siempre se alcanza en al menos un <strong class="text-fuchsia-800">vértice (punto extremo)</strong> de la región factible.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Los 3 Pasos del Método Gráfico -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          Procedimiento Completo en 3 Pasos
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Para resolver cualquier problema bidimensional (<em>x, y</em>) con rigor en menos de 10 minutos:</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Graficar la Región Factible:</strong> Convierte cada inecuación en recta frontera (despejando <em>y</em> o hallando sus cortes con los ejes) y usa flechas para marcar el semiplano válido hasta cerrar el recinto común.</li>
          <li><strong class="text-violet-800">Calcular los Vértices Analíticamente:</strong> Identifica las esquinas del polígono y resuelve el <strong class="text-cyan-800">sistema de ecuaciones 2×2</strong> de las dos rectas que se cruzan en cada vértice (nunca dependas solo del ojo en el dibujo).</li>
          <li><strong class="text-cyan-800">Evaluar la Función Objetivo (Z):</strong> Sustituye las coordenadas <em>(x, y)</em> de cada vértice en <strong>Z = ax + by</strong> y selecciona el valor <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">máximo o mínimo</span> según pida el problema.</li>
        </ol>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para No Fallar -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos de Graficación y Casos Especiales (Meta: 10 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Atajos para dibujar rectas y semiplanos al instante</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-violet-800">Usa 3 puntos por recta (no solo 2):</strong> Con dos puntos basta para trazar una línea, pero un tercer punto funciona como <strong class="text-cyan-800">detector automático de errores</strong>; si no quedan alineados, revisa tus cuentas.</li>
            <li><strong class="text-cyan-800">La prueba del origen (0, 0):</strong> Para saber qué lado sombrear, sustituye <code>x = 0, y = 0</code> en la inecuación. Si se cumple (ej. <code>0 ≤ 10</code>), sombrea hacia el origen; si es falsa, sombrea hacia el lado opuesto.</li>
            <li><strong class="text-amber-800">Etiqueta cada recta en el plano:</strong> Escribe la ecuación sobre cada línea dibujada para saber exactamente qué par de ecuaciones igualar al buscar cada vértice.</li>
          </ul>
        </div>
B. Casos especiales que suelen preguntar en exámenes
• Soluciones óptimas múltiples: Si dos vértices adyacentes dan exactamente el mismo valor óptimo de Z, entonces todo el segmento que los une es solución óptima.
• Región infactible (vacía): Si las restricciones se contradicen y no hay área común, el modelo no tiene solución.
`,
ejercicioPregunta: "En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
opciones: [
"En el centroide exacto del polígono",
"En al menos uno de los vértices de la región factible",
"Fuera de las restricciones de no negatividad",
"Únicamente sobre el eje vertical"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
opciones: [
"En el centroide exacto del polígono",
"En al menos uno de los vértices de la región factible",
"Fuera de las restricciones de no negatividad",
"Únicamente sobre el eje vertical"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué establecen las restricciones de no negatividad en un modelo estándar de Programación Lineal?",
opciones: [
"Que todas las variables de decisión cumplen xᵢ ≥ 0",
"Que los coeficientes de costos son negativos",
"Que la función objetivo Z debe ser igual a cero",
"Que no existen restricciones de desigualdad"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Cómo se denomina el conjunto de todos los puntos que satisfacen simultáneamente todas las restricciones del modelo?",
opciones: [
"Región factible",
"Vector gradiente",
"Matriz identidad",
"Espacio nulo"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Qué característica matemática deben cumplir tanto la función objetivo como las restricciones en Programación Lineal?",
opciones: [
"Ser polinomios cuadráticos",
"Ser expresiones lineales de primer grado",
"Contener funciones trigonométricas",
"Tener exponentes variables"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué ocurre cuando en un problema de Programación Lineal no existe ningún punto que cumpla todas las restricciones a la vez?",
opciones: [
"El problema tiene infinitas soluciones",
"El problema es infactible (región factible vacía)",
"La solución óptima es el origen (0,0)",
"Se convierte en un problema no lineal"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "En un problema de Programación Lineal con región factible acotada y no vacía, ¿dónde se localiza siempre la solución óptima?",
opciones: [
"En el centroide exacto del polígono",
"En al menos uno de los vértices de la región factible",
"Fuera de las restricciones de no negatividad",
"Únicamente sobre el eje vertical"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué establecen las restricciones de no negatividad en un modelo estándar de Programación Lineal?",
opciones: [
"Que todas las variables de decisión cumplen xᵢ ≥ 0",
"Que los coeficientes de costos son negativos",
"Que la función objetivo Z debe ser igual a cero",
"Que no existen restricciones de desigualdad"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Cómo se denomina el conjunto de todos los puntos que satisfacen simultáneamente todas las restricciones del modelo?",
opciones: [
"Región factible",
"Vector gradiente",
"Matriz identidad",
"Espacio nulo"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Qué característica matemática deben cumplir tanto la función objetivo como las restricciones en Programación Lineal?",
opciones: [
"Ser polinomios cuadráticos",
"Ser expresiones lineales de primer grado",
"Contener funciones trigonométricas",
"Tener exponentes variables"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué ocurre cuando en un problema de Programación Lineal no existe ningún punto que cumpla todas las restricciones a la vez?",
opciones: [
"El problema tiene infinitas soluciones",
"El problema es infactible (región factible vacía)",
"La solución óptima es el origen (0,0)",
"Se convierte en un problema no lineal"
],
respuestaCorrecta: 1
}
]
};