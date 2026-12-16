export default {
  id: 41,
  idOriginalReferencia: 17,
  vista: "redisenada",
  titulo: "Producto Punto, Producto Cruz y Geometría en ℝ³",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Vectorial",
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
    "Cálculo Vectorial",
    "Vectores",
    "Producto Punto",
    "Producto Cruz",
    "Gráficos 3D"
  ],
  competenciaTemaCentral: "Cálculo Vectorial / Producto escalar (u·v), producto vectorial (u×v) y ortogonalidad en ℝ³",
  objetivoAprendizaje: "Diferenciar el producto punto y el producto cruz en el espacio tridimensional para verificar ortogonalidad y calcular vectores normales a superficies en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      El <strong class="text-fuchsia-800">análisis vectorial en ℝ³</strong> modela fuerzas, trayectorias y superficies en entornos tridimensionales expresando cualquier vector como combinación lineal de la base canónica (<strong class="text-violet-800">î, ĵ, k̂</strong>).
    </p>
    <p>
      Sus dos operaciones clave son el <strong class="text-cyan-800">Producto Punto</strong> (que devuelve un escalar para medir ángulos y ortogonalidad) y el <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Producto Cruz</span> (que genera un vector normal indispensable en gráficos 3D y física). Explora cada sección interactiva:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "5zsfjUHsf7M",
  videoTitulo: "Producto punto y producto cruz, Cálculo de varias variables clase 2",
  urlVideo: "https://youtube.com",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · u · v vs. u × v · Geometría en ℝ³</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Producto Punto, Producto Cruz y Geometría en ℝ³
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para verificar perpendicularidad, calcular determinantes 3×3 y obtener normales de superficie.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-cubes text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Operaciones Vectoriales en ℝ³</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar las fórmulas, el determinante de cofactores y los trucos de cálculo</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Producto Punto (Escalar) -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Producto Punto (Escalar) y Prueba de Ortogonalidad
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Toma dos vectores <strong>u = (x₁, y₁, z₁)</strong> y <strong>v = (x₂, y₂, z₂)</strong> y devuelve un <strong class="text-fuchsia-800">número real (escalar)</strong>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          u · v = x₁x₂ + y₁y₂ + z₁z₂ = |u| |v| cos(θ)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-violet-800">Prueba de Ortogonalidad:</strong> Si dos vectores no nulos son perpendiculares (θ = 90°), entonces <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">u · v = 0</span>.</li>
          <li><strong class="text-cyan-800">Signo del producto:</strong> Si <strong>u · v &gt; 0</strong> el ángulo es agudo (&lt; 90°); si <strong>u · v &lt; 0</strong> el ángulo es obtuso (&gt; 90°).</li>
          <li><strong class="text-fuchsia-800">Norma al cuadrado:</strong> El producto punto de un vector consigo mismo equivale a su magnitud al cuadrado: <strong>u · u = |u|²</strong>. Es conmutativo (<strong>u · v = v · u</strong>).</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Producto Cruz (Vectorial) -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          Producto Cruz (Vectorial) y Cálculo por Determinante
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Toma dos vectores en ℝ³ y devuelve un <strong class="text-violet-800">nuevo vector</strong> estrictamente <strong class="text-fuchsia-800">perpendicular (normal)</strong> al plano formado por ambos:</p>
        <div class="bg-amber-50/90 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">

          |u × v| = |u| |v| sen(θ) = Área del Paralelogramo
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-cyan-800">Método práctico (Determinante 3×3):</strong> Coloca <strong>î, ĵ, k̂</strong> en la primera fila, <strong>u</strong> en la segunda y <strong>v</strong> en la tercera, respetando los signos alternados <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">+ î , - ĵ , + k̂</span>.</li>
          <li><strong class="text-fuchsia-800">Anticonmutatividad:</strong> El orden importa; invertir los factores invierte el sentido del vector resultante: <strong>u × v = -(v × u)</strong>.</li>
          <li><strong class="text-violet-800">Vectores paralelos:</strong> Si <strong>u</strong> y <strong>v</strong> son paralelos (o si haces <strong>u × u</strong>), el resultado es el <strong class="text-cyan-800">vector nulo (0, 0, 0)</strong>.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Resolver en 10 Minutos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos de Cálculo 3D y Reglas de Oro (Meta: 10 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Atajos para no fallar en el determinante 3×3</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-violet-800">El signo menos de la componente ĵ:</strong> Es el olvido número uno. Al tapar la columna central (<strong>ĵ</strong>), antepón siempre un signo negativo: <code>- (x₁z₂ - z₁x₂) ĵ</code>.</li>
            <li><strong class="text-cyan-800">Verificación instantánea en 5 segundos:</strong> Haz el producto punto de tu vector resultante <strong>w = u × v</strong> con <strong>u</strong> (o con <strong>v</strong>). Si <code>w · u = 0</code>, tu producto cruz está 100% libre de errores de signos.</li>
            <li><strong class="text-amber-800">Área de un triángulo en ℝ³:</strong> Si te piden el área del triángulo formado por <strong>u</strong> y <strong>v</strong>, simplemente divide entre 2 el módulo del producto cruz: <code>Área = ½ |u × v|</code>.</li>
          </ul>
        </div>
B. Aplicación directa en Gráficos 3D y Motores de Videojuegos
• Normales e Iluminación (Shaders): El producto cruz entre dos aristas de un polígono calcula su vector normal para determinar cómo rebota la luz; el producto punto entre esa normal y el rayo de luz define el brillo de la superficie.
`,
ejercicioPregunta: "Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
opciones: [
"1",
"0",
"El vector nulo (0,0,0)",
"-1"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
opciones: [
"1",
"0",
"El vector nulo (0,0,0)",
"-1"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es el resultado de calcular el producto cruz de un vector consigo mismo (u × u) en ℝ³?",
opciones: [
"El vector nulo (0,0,0)",
"El escalar |u|²",
"El escalar 1",
"Un vector unitario paralelo"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Qué tipo de entidad matemática resulta al calcular el producto vectorial (u × v) en ℝ³?",
opciones: [
"Un número escalar",
"Un vector perpendicular tanto a u como a v",
"Una matriz de 3×3",
"Un ángulo en radianes"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué propiedad cumple el producto cruz respecto al orden de los vectores (u × v frente a v × u)?",
opciones: [
"Es conmutativo: u × v = v × u",
"Es anticonmutativo: u × v = -(v × u)",
"Siempre da el mismo vector unitario",
"No está definido si se invierte el orden"
],
respuestaCorrecta: 1
},
{
pregunta: "Geométricamente, ¿qué representa la magnitud |u × v| de dos vectores no paralelos en ℝ³?",
opciones: [
"La longitud de la suma u + v",
"El área del paralelogramo formado por u y v",
"El volumen de una esfera",
"La proyección escalar de u sobre v"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "Si dos vectores no nulos u y v en ℝ³ son perpendiculares (ortogonales), ¿cuál es el resultado de su producto punto (u · v)?",
opciones: [
"1",
"0",
"El vector nulo (0,0,0)",
"-1"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es el resultado de calcular el producto cruz de un vector consigo mismo (u × u) en ℝ³?",
opciones: [
"El vector nulo (0,0,0)",
"El escalar |u|²",
"El escalar 1",
"Un vector unitario paralelo"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Qué tipo de entidad matemática resulta al calcular el producto vectorial (u × v) en ℝ³?",
opciones: [
"Un número escalar",
"Un vector perpendicular tanto a u como a v",
"Una matriz de 3×3",
"Un ángulo en radianes"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué propiedad cumple el producto cruz respecto al orden de los vectores (u × v frente a v × u)?",
opciones: [
"Es conmutativo: u × v = v × u",
"Es anticonmutativo: u × v = -(v × u)",
"Siempre da el mismo vector unitario",
"No está definido si se invierte el orden"
],
respuestaCorrecta: 1
},
{
pregunta: "Geométricamente, ¿qué representa la magnitud |u × v| de dos vectores no paralelos en ℝ³?",
opciones: [
"La longitud de la suma u + v",
"El área del paralelogramo formado por u y v",
"El volumen de una esfera",
"La proyección escalar de u sobre v"
],
respuestaCorrecta: 1
}
]
};
