export default {
  id: 51,
  idOriginalReferencia: 23,
  vista: "redisenada",
  titulo: "Ley de Coulomb y Campo Eléctrico en Sistemas Discretos",
  area: "Matemáticas y ciencias básicas",
  subarea: "Electricidad y Magnetismo",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Electricidad y Magnetismo",
    "Física",
    "Electrostática",
    "Ley de Coulomb",
    "Superposición"
  ],
  competenciaTemaCentral: "Electricidad y Magnetismo / Interacción electrostática, Ley de Coulomb y principio de superposición",
  objetivoAprendizaje: "Calcular la magnitud de la fuerza electrostática entre cargas puntuales y determinar el campo eléctrico resultante aplicando el principio de superposición en un lapso de 10 minutos.",
  explicacion: "La electrostática estudia las interacciones entre cargas eléctricas en reposo, fundamento físico de capacitores, semiconductores y pantallas táctiles capacitivas. Cuando intervienen múltiples cargas en un plano, el campo o fuerza total se obtiene sumando vectorialmente cada contribución individual (Principio de Superposición). Explora las leyes fundamentales, el método vectorial paso a paso y los trucos de cálculo desplegando cada sección:",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "rAUF5E0COMY",
  videoTitulo: "Principio de Superposición | Campo Eléctrico y Ley de Coulomb con Ejemplos",
  urlVideo: "https://youtu.be",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-700">Cápsula Interactiva · F = k·|q₁·q₂|/r² · Superposición</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Ley de Coulomb y Campo Eléctrico en Sistemas Discretos
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para dominar la interacción electrostática y la suma vectorial de campos eléctricos.
    </p>
  </div>

  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-bolt text-3xl text-slate-800"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Electrostática y Superposición</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar las ecuaciones, el método vectorial y los trucos prácticos</p>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Ley de Coulomb y Campo Eléctrico -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-violet-300">1</span>
          Ley de Coulomb y Campo Eléctrico Puntual
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Toda carga eléctrica genera un campo en el espacio que la rodea e interactúa con otras cargas según la ley del inverso del cuadrado:</p>
        <div class="bg-cyan-50/80 p-2 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          F = k · |q₁ · q₂| / r² &nbsp;&nbsp;|&nbsp;&nbsp; E = F / q₀ = k · |q| / r²
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Constante de Coulomb (k):</strong> Vale <strong>8.99 × 10⁹ N·m²/C²</strong> (aprox. <strong>9 × 10⁹</strong>) en el vacío o aire.</li>
          <li><strong>Sentido de las líneas de campo:</strong> Las cargas <strong>positivas (+)</strong> generan campos que apuntan radialmente <em>hacia afuera</em> (fuentes); las <strong>negativas (-)</strong> generan campos que apuntan <em>hacia adentro</em> (sumideros).</li>
          <li><strong>Unidades en el SI:</strong> Carga en Coulombs (<strong>C</strong>), distancia en metros (<strong>m</strong>), fuerza en Newtons (<strong>N</strong>) y campo eléctrico en <strong>N/C</strong>.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Principio de Superposición en 2D (Método Vectorial) -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Principio de Superposición en 2D (Paso a Paso)
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Cuando hay 2 o más cargas en un plano, el campo eléctrico total en un punto <strong>P</strong> es la <strong>suma vectorial</strong> de los campos individuales (<strong>E<sub>total</sub> = E₁ + E₂ + ... + E<sub>n</sub></strong>):</p>
        <ol class="list-decimal pl-4 space-y-1.5">
          <li><strong>Vector desplazamiento (r⃗):</strong> Resta las coordenadas del punto de evaluación menos la posición de la carga: <strong>r⃗ = P - Q = Δx î + Δy ĵ</strong> (si te dan datos polares, usa <em>x = r·cos(θ)</em> e <em>y = r·sin(θ)</em>).</li>
          <li><strong>Distancia real (módulo |r|):</strong> Aplica Pitágoras: <strong>r = √(Δx² + Δy²)</strong>.</li>
          <li><strong>Vector unitario de posición (û):</strong> Divide el vector entre su módulo (<strong>û = r⃗ / r</strong>) para conservar la dirección exacta.</li>
          <li><strong>Campo vectorial individual:</strong> Multiplica la magnitud escalar por el vector unitario: <strong>E⃗<sub>i</sub> = (k · |q<sub>i</sub>| / r²) · û</strong>.</li>
          <li><strong>Suma por componentes y módulo final:</strong> Suma todas las componentes <strong>î</strong> entre sí y todas las <strong>ĵ</strong> entre sí. Finalmente halla la magnitud total con <strong>|E<sub>total</sub>| = √(E<sub>x</sub>² + E<sub>y</sub>²)</strong> y su ángulo con <strong>θ = tan⁻¹(E<sub>y</sub> / E<sub>x</sub>)</strong>.</li>
        </ol>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Resolver en 10 Minutos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">3</span>
          Trucos, Conversiones y Errores Frecuentes (Meta: 10 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-violet-50/70 p-2.5 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-slate-900 block">A. Tabla exprés de prefijos (¡Convierte antes de operar!)</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>mili (mC, mm):</strong> × 10⁻³ &nbsp;|&nbsp; <strong>micro (μC):</strong> × 10⁻⁶ &nbsp;|&nbsp; <strong>nano (nC):</strong> × 10⁻⁹ &nbsp;|&nbsp; <strong>centi (cm):</strong> × 10⁻²</li>
            <li><strong>Atajo mental con k:</strong> Como <em>k ≈ 9 × 10⁹</em> y las cargas suelen estar en <em>μC (10⁻⁶)</em>, al multiplicarlos siempre queda <strong>10³</strong> (miles), lo que agiliza el cálculo.</li>
          </ul>
        </div>
        <div class="space-y-1.5">
          <strong class="text-slate-900 block">B. Reglas de oro para no equivocarte</strong>
          <ul class="list-disc pl-4 space-y-1.5">
            <li><strong>No metas signos negativos en la fórmula escalar:</strong> Usa siempre el <strong>valor absoluto |q|</strong> para calcular la magnitud de <em>F</em> o <em>E</em>. El signo de la carga solo sirve para dibujar hacia dónde apunta la flecha (repulsión/atracción o saliendo/entrando).</li>
            <li><strong>Ojo con el cuadrado de la distancia (r²):</strong> Es el olvido número uno en exámenes. Además, recuerda que si duplicas la distancia, la fuerza cae a <strong>1/4</strong>; si la reduces a la mitad, sube <strong>4 veces</strong>.</li>
            <li><strong>Verifica el cuadrante del ángulo:</strong> La calculadora con <em>tan⁻¹(E<sub>y</sub> / E<sub>x</sub>)</em> siempre devuelve ángulos entre -90° y +90°. Si <strong>E<sub>x</sub></strong> es negativa (segundo o tercer cuadrante), suma o resta <strong>180°</strong> según el dibujo de tu vector.</li>
            <li><strong>Calculadora en grados (DEG):</strong> Cuando trabajes con ángulos en grados (ej. 30° o 150°), asegúrate de tener la calculadora en modo <strong>DEG (D)</strong>.</li>
          </ul>
        </div>
`,
ejercicioPregunta: "Si la distancia (r) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?",
opciones: [
"Se reduce a la mitad",
"Se reduce a la cuarta parte",
"Se duplica",
"Permanece constante"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "Si la distancia (r) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?",
opciones: [
"Se reduce a la mitad",
"Se reduce a la cuarta parte",
"Se duplica",
"Permanece constante"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es la unidad de medida de la intensidad del campo eléctrico (E) en el Sistema Internacional?",
opciones: [
"Newton por Coulomb (N/C)",
"Tesla (T)",
"Weber (Wb)",
"Faradio (F)"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Hacia dónde apuntan las líneas de campo eléctrico generadas por una carga puntual positiva aislada?",
opciones: [
"Radialmente hacia afuera de la carga",
"Radialmente hacia adentro de la carga",
"En círculos concéntricos alrededor de la carga",
"Paralelas a la superficie terrestre"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Cómo se obtiene el campo eléctrico resultante en un punto cuando existen múltiples cargas discretas?",
opciones: [
"Sumando escalarmente todas las magnitudes sin importar su dirección",
"Aplicando el principio de superposición (suma vectorial de cada campo)",
"Multiplicando las cargas entre sí",
"Tomando únicamente el campo de la carga más cercana"
],
respuestaCorrecta: 1
},
{
pregunta: "De acuerdo con la Ley de Coulomb, si dos cargas puntuales tienen signos opuestos (+ y -), ¿cómo es la fuerza entre ellas?",
opciones: [
"De repulsión",
"De atracción",
"Nula",
"Perpendicular a la línea que las une"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "Si la distancia (r) entre dos cargas puntuales se duplica, ¿qué ocurre con la magnitud de la fuerza eléctrica entre ellas?",
opciones: [
"Se reduce a la mitad",
"Se reduce a la cuarta parte",
"Se duplica",
"Permanece constante"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es la unidad de medida de la intensidad del campo eléctrico (E) en el Sistema Internacional?",
opciones: [
"Newton por Coulomb (N/C)",
"Tesla (T)",
"Weber (Wb)",
"Faradio (F)"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Hacia dónde apuntan las líneas de campo eléctrico generadas por una carga puntual positiva aislada?",
opciones: [
"Radialmente hacia afuera de la carga",
"Radialmente hacia adentro de la carga",
"En círculos concéntricos alrededor de la carga",
"Paralelas a la superficie terrestre"
],
respuestaCorrecta: 0
},
{
pregunta: "¿Cómo se obtiene el campo eléctrico resultante en un punto cuando existen múltiples cargas discretas?",
opciones: [
"Sumando escalarmente todas las magnitudes sin importar su dirección",
"Aplicando el principio de superposición (suma vectorial de cada campo)",
"Multiplicando las cargas entre sí",
"Tomando únicamente el campo de la carga más cercana"
],
respuestaCorrecta: 1
},
{
pregunta: "De acuerdo con la Ley de Coulomb, si dos cargas puntuales tienen signos opuestos (+ y -), ¿cómo es la fuerza entre ellas?",
opciones: [
"De repulsión",
"De atracción",
"Nula",
"Perpendicular a la línea que las une"
],
respuestaCorrecta: 1
}
]
};