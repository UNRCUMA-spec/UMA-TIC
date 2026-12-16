export default {
  id: 50,
  idOriginalReferencia: 26,
  vista: "redisenada",
  titulo: "Método Simplex y Análisis de Sensibilidad",
  area: "Matemáticas y ciencias básicas",
  subarea: "Teoría y Práctica de la Optimización",
  duracion: "12 min",
  nivel: "Avanzado",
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
    "Método Simplex",
    "Variables de Holgura",
    "Precio Sombra",
    "Programación Lineal"
  ],
  competenciaTemaCentral: "Teoría y Práctica de la Optimización / Forma estándar Simplex, variables de holgura y precios sombra",
  objetivoAprendizaje: "Estandarizar restricciones mediante variables de holgura para plantear el algoritmo Simplex e interpretar el precio sombra en el análisis de sensibilidad en un lapso de 12 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      El <strong class="text-fuchsia-800">Método Simplex</strong> resuelve modelos de programación lineal con múltiples variables desplazándose algebraicamente entre vértices adyacentes de la región factible hasta alcanzar el valor óptimo de <strong class="text-violet-800">Z</strong>.
    </p>
    <p>
      Una vez obtenida la tabla óptima, el <strong class="text-cyan-800">análisis de sensibilidad</strong> evalúa cómo cambia la utilidad o costo cuando varían los recursos disponibles mediante el <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Precio Sombra</span>. Explora cada bloque interactivo:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "SD7XL226MNI",
  videoTitulo: "Precios sombra en el análisis de sensibilidad del método simplex",
  urlVideo: "https://youtu.be",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · Forma Estándar · Precio Sombra</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Método Simplex y Análisis de Sensibilidad
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para estandarizar restricciones, alcanzar la tabla óptima e interpretar precios sombra.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-diagram-next text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Algoritmo Simplex y Sensibilidad</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar las reglas de estandarización, precios sombra y trucos prácticos</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Forma Estándar y Variables de Holgura -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Forma Estándar, Variables de Holgura y Optimalidad
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Para construir la tabla inicial del Método Simplex, todas las restricciones deben expresarse como <strong class="text-violet-800">ecuaciones de igualdad (=)</strong> con términos independientes no negativos:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          a₁x₁ + a₂x₂ ≤ b &nbsp;⟶&nbsp; a₁x₁ + a₂x₂ + s₁ = b &nbsp;(con s₁ ≥ 0)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Variable de holgura (s<sub>i</sub> o h<sub>i</sub>):</strong> Representa la cantidad de recurso disponible que <em>sobra</em> o no se utiliza en esa restricción, y entra en la función objetivo con coeficiente <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">0</span>.</li>
          <li><strong class="text-violet-800">Criterio de parada (Solución Óptima):</strong> En maximización, el algoritmo se detiene cuando todos los indicadores de la fila objetivo (<strong class="text-cyan-800">C<sub>j</sub> - Z<sub>j</sub></strong>) son <strong class="text-fuchsia-800">cero o negativos (≤ 0)</strong>.</li>
          <li><strong class="text-cyan-800">Variables básicas vs. no básicas:</strong> Las variables que aparecen en la columna base de la tabla óptima toman el valor del lado derecho; las que no aparecen en la base valen <strong class="text-amber-800">0</strong>.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Análisis de Sensibilidad y Precio Sombra -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          Análisis de Sensibilidad: Interpretación del Precio Sombra
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>El <strong class="text-fuchsia-800">Precio Sombra (valor dual)</strong> mide cuánto cambia el valor óptimo de la función objetivo (<strong class="text-violet-800">Z</strong>) por cada <strong class="text-amber-800">unidad adicional</strong> que aumente el lado derecho (<strong class="text-cyan-800">b<sub>i</sub></strong>) de una restricción, manteniendo todo lo demás constante:</p>
        <div class="bg-amber-50/90 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          ΔZ = (Precio Sombra<sub>i</sub>) × (Δb<sub>i</sub>)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-violet-800">Dónde leerlo en la tabla óptima:</strong> Se ubica en la fila <strong class="text-fuchsia-800">Z<sub>j</sub></strong> (o como el valor absoluto de <strong class="text-cyan-800">C<sub>j</sub> - Z<sub>j</sub></strong>) exactamente debajo de la columna de la variable de holgura (<strong class="text-amber-800">s<sub>i</sub></strong>) asociada a ese recurso.</li>
          <li><strong class="text-fuchsia-800">Restricción saturada (s<sub>i</sub> = 0):</strong> El recurso se consumió al 100% (es un cuello de botella). Su precio sombra es <strong class="text-cyan-800">positivo (&gt; 0)</strong> e indica el precio máximo adicional que conviene pagar por una unidad extra de ese recurso.</li>
          <li><strong class="text-cyan-800">Restricción con holgura (s<sub>i</sub> &gt; 0):</strong> Sobró recurso sin usar. Su precio sombra es obligatoriamente <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">cero (0)</span>, porque comprar más de algo que ya sobra no mejora la ganancia.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Resolver en 12 Minutos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos de Pivoteo y Reglas de Oro (Meta: 12 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Regla rápida para elegir pivote sin equivocarte</strong>
          <ul class="list-disc pl-4 space-y-1">
• 
Columna pivote (Variable que entra): Elige la columna con el valor más positivo en Cj - Zj (o el más negativo si usas la fila Zj - Cj).
• 
Fila pivote (Variable que sale): Divide cada valor del lado derecho (bi) entre el coeficiente positivo correspondiente de la columna pivote (aij > 0) y elige el cociente mínimo no negativo.
• 
Nunca dividas entre cero o negativos: Si un coeficiente en la columna pivote es ≤ 0, esa fila se ignora en la prueba del cociente mínimo (evita salir de la región factible).
B. Consejos clave en Sensibilidad
• El precio sombra no es infinito: Solo es válido dentro del intervalo de factibilidad del término derecho; si aumentas demasiado un recurso, cambiará la base óptima y deberás recalcular.
• Verifica siempre la holgura primero: Antes de multiplicar por el precio sombra, revisa si en la tabla óptima sobra recurso (si > 0); si sobra, la mejora en Z al aumentar ese recurso es automáticamente 0.
`,
ejercicioPregunta: "¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
opciones: [
"Para eliminar la función objetivo",
"Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
"Para volver no lineal el modelo matemático",
"Para garantizar que todas las variables sean negativas"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
opciones: [
"Para eliminar la función objetivo",
"Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
"Para volver no lineal el modelo matemático",
"Para garantizar que todas las variables sean negativas"
],
respuestaCorrecta: 1
},
{
pregunta: "En el análisis de sensibilidad del Método Simplex, ¿qué representa el 'precio sombra' asociado a una restricción?",
opciones: [
"El cambio en el valor óptimo de Z por cada unidad adicional disponible del recurso",
"El costo de oportunidad de una variable artificial",
"El número total de iteraciones del algoritmo",
"La holgura máxima permitida en el modelo"
],
respuestaCorrecta: 0
},
{
pregunta: "Si en la solución óptima una variable de holgura s₁ vale 0, ¿qué significa respecto a ese recurso?",
opciones: [
"El recurso se consumió al 100% (restricción activa o saturada)",
"Sobró todo el recurso sin utilizar",
"El problema no tiene solución factible",
"El precio sombra es obligatoriamente negativo"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Cómo recorre el algoritmo Simplex la región factible hasta encontrar el óptimo?",
opciones: [
"Evaluando puntos aleatorios en el interior del polígono",
"Desplazándose algebraicamente entre vértices adyacentes mejorando Z en cada paso",
"Dividiendo el espacio en cuadrículas infinitesimales",
"Calculando derivadas parciales de segundo orden"
],
respuestaCorrecta: 1
},
{
pregunta: "Si en la solución óptima sobra parte de un recurso (es decir, su variable de holgura sᵢ > 0), ¿cuál es su precio sombra?",
opciones: [
"Infinito",
"Cero (0), porque aumentar un recurso que ya sobra no mejora Z",
"Igual al coeficiente de la función objetivo",
"Siempre igual a 1"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "¿Para qué se introducen las variables de holgura (sᵢ) al plantear la tabla inicial del Método Simplex?",
opciones: [
"Para eliminar la función objetivo",
"Para convertir las restricciones de desigualdad (≤) en ecuaciones de igualdad (=)",
"Para volver no lineal el modelo matemático",
"Para garantizar que todas las variables sean negativas"
],
respuestaCorrecta: 1
},
{
pregunta: "En el análisis de sensibilidad del Método Simplex, ¿qué representa el 'precio sombra' asociado a una restricción?",
opciones: [
"El cambio en el valor óptimo de Z por cada unidad adicional disponible del recurso",
"El costo de oportunidad de una variable artificial",
"El número total de iteraciones del algoritmo",
"La holgura máxima permitida en el modelo"
],
respuestaCorrecta: 0
},
{
pregunta: "Si en la solución óptima una variable de holgura s₁ vale 0, ¿qué significa respecto a ese recurso?",
opciones: [
"El recurso se consumió al 100% (restricción activa o saturada)",
"Sobró todo el recurso sin utilizar",
"El problema no tiene solución factible",
"El precio sombra es obligatoriamente negativo"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Cómo recorre el algoritmo Simplex la región factible hasta encontrar el óptimo?",
opciones: [
"Evaluando puntos aleatorios en el interior del polígono",
"Desplazándose algebraicamente entre vértices adyacentes mejorando Z en cada paso",
"Dividiendo el espacio en cuadrículas infinitesimales",
"Calculando derivadas parciales de segundo orden"
],
respuestaCorrecta: 1
},
{
pregunta: "Si en la solución óptima sobra parte de un recurso (es decir, su variable de holgura sᵢ > 0), ¿cuál es su precio sombra?",
opciones: [
"Infinito",
"Cero (0), porque aumentar un recurso que ya sobra no mejora Z",
"Igual al coeficiente de la función objetivo",
"Siempre igual a 1"
],
respuestaCorrecta: 1
}
]
};