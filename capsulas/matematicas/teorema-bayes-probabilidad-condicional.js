export default {
  id: 43,
  idOriginalReferencia: 19,
  vista: "redisenada",
  titulo: "Teorema de Bayes y Probabilidad Condicional en Clasificación",
  area: "Matemáticas y ciencias básicas",
  subarea: "Probabilidad y Estadística",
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
    "Probabilidad y Estadística",
    "Teorema de Bayes",
    "Ciencia de Datos",
    "Filtros Spam",
    "Árbol de Probabilidad"
  ],
  competenciaTemaCentral: "Probabilidad y Estadística / Probabilidad condicional P(A|B) y Teorema de Bayes",
  objetivoAprendizaje: "Calcular probabilidades condicionales y actualizar creencias a priori mediante el Teorema de Bayes para resolver problemas de clasificación y diagnóstico en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      La <strong class="text-fuchsia-800">probabilidad condicional P(A | B)</strong> mide la posibilidad de que ocurra una hipótesis <strong>A</strong> sabiendo que ya observamos una evidencia <strong>B</strong> (lo que reduce el espacio muestral).
    </p>
    <p>
      El <strong class="text-violet-800">Teorema de Bayes</strong> actualiza nuestra estimación inicial (<strong class="text-cyan-800">a priori</strong>) con nueva evidencia para obtener la <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">probabilidad a posteriori</span>, base de filtros anti-spam y diagnóstico médico. Explora cada bloque interactivo:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "gm-d5cB9Kdw",
  videoTitulo: "Aprende el Teorema de Bayes con un Ejemplo de Spam | Probabilidad Explicada Paso a Paso",
  urlVideo: "https://youtu.be",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · P(A|B) = [P(B|A)·P(A)] / P(B) · Clasificación</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Teorema de Bayes y Probabilidad Condicional en Clasificación
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para invertir probabilidades condicionales, construir árboles de decisión y actualizar creencias.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-dice text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Inferencia Bayesiana y Árboles</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar los 3 componentes, la probabilidad total y los trucos de resolución</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Fórmula y los 3 Componentes de Bayes -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Fórmula Maestra y los 3 Componentes Clave
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Permite calcular la probabilidad inversa <strong>P(A | B)</strong> cuando conocemos el comportamiento directo <strong>P(B | A)</strong>:</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          P(A | B) = [ P(B | A) · P(A) ] / P(B)
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 my-1">
          <div class="bg-fuchsia-50/80 p-2 rounded-lg border border-fuchsia-300">
            <strong class="text-fuchsia-900 block">1. A Priori P(A)</strong>
            Creencia inicial antes de ver evidencia (ej. 40% de correos son spam).
          </div>
          <div class="bg-violet-50/80 p-2 rounded-lg border border-violet-300">
            <strong class="text-violet-900 block">2. Verosimilitud P(B|A)</strong>
            Qué tan probable es la evidencia <em>B</em> si la hipótesis <em>A</em> es cierta.
          </div>
          <div class="bg-amber-50/90 p-2 rounded-lg border border-amber-300">
            <strong class="text-amber-900 block">3. A Posteriori P(A|B)</strong>
            Probabilidad actualizada tras observar la evidencia <em>B</em>.
          </div>
        </div>
      </div>
    </details>

    <!-- Acordeón 2: Probabilidad Total y Ejemplo del Filtro Anti-Spam -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          El Denominador P(B) y Caso Real: Filtro Anti-Spam
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Casi nunca te dan <strong>P(B)</strong> directo; se calcula con la <strong class="text-violet-800">Ley de Probabilidad Total</strong> sumando todas las ramas donde ocurre <em>B</em>:</p>
        <div class="bg-amber-50/90 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs font-bold text-slate-900 my-1">
          P(B) = P(B | A)·P(A) + P(B | ¬A)·P(¬A)
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-fuchsia-800">Datos del ejemplo (Palabra "GANASTE"):</strong> Correo Spam <strong>P(S) = 0.40</strong> (No Spam <strong>P(¬S) = 0.60</strong>). Aparece "GANASTE" en el <strong>70%</strong> de spam (<code>0.70</code>) y en el <strong>10%</strong> de correos legítimos (<code>0.10</code>).</li>
          <li><strong class="text-cyan-800">Cálculo paso a paso:</strong> Numerador = <code>0.70 × 0.40 = 0.28</code>. Denominador = <code>0.28 + (0.10 × 0.60) = 0.28 + 0.06 = 0.34</code>.</li>
          <li><strong class="text-violet-800">Conclusión:</strong> <code>0.28 / 0.34 = 0.8235</code> (<span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">82.35%</span>). Ver esa sola palabra sube el riesgo de spam del 40% al 82.35%.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Consejos para Resolver en 10 Minutos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos de Árboles y Verificación Rápida (Meta: 10 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Reglas de oro para no equivocarte en Bayes</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-violet-800">El numerador SIEMPRE está repetido en el denominador:</strong> En la fracción final <code>[ X ] / [ X + Y ]</code>, el término de arriba (<code>X</code>) debe aparecer idéntico como primer sumando abajo. Si no coincide, revisa las ramas.</li>
            <li><strong class="text-cyan-800">Verifica que las ramas hermanas sumen 1 (100%):</strong> Si <em>P(Spam) = 0.40</em>, su complemento <em>P(No Spam)</em> debe ser <em>0.60</em>.</li>
            <li><strong class="text-amber-800">No confundas P(A|B) con P(B|A):</strong> La probabilidad de dar positivo estando enfermo (<em>sensibilidad</em>) no es igual a la probabilidad de estar enfermo tras dar positivo.</li>
          </ul>
        </div>
B. Independencia estadística
• Eventos independientes: Si A y B son independientes, saber que ocurrió B no cambia nada: P(A | B) = P(A) y su intersección es simplemente P(A ∩ B) = P(A) · P(B).
`,
ejercicioPregunta: "Si dos eventos A y B son estadísticamente independientes, ¿a qué es igual la probabilidad condicional P(A | B)?",
opciones: [
"0",
"P(A)",
"P(B)",
"P(A) + P(B)"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "Si dos eventos A y B son estadísticamente independientes, ¿a qué es igual la probabilidad condicional P(A | B)?",
opciones: [
"0",
"P(A)",
"P(B)",
"P(A) + P(B)"
],
respuestaCorrecta: 1
},
{
pregunta: "En la expresión del Teorema de Bayes P(A|B) = [P(B|A)·P(A)] / P(B), ¿cómo se denomina el término P(A)?",
opciones: [
"Probabilidad a posteriori",
"Probabilidad a priori",
"Verosimilitud marginal",
"Desviación condicional"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué ocurre con la probabilidad conjunta P(A ∩ B) cuando A y B son eventos independientes?",
opciones: [
"P(A ∩ B) = P(A) + P(B)",
"P(A ∩ B) = P(A) · P(B)",
"P(A ∩ B) = P(A) / P(B)",
"P(A ∩ B) = 0"
],
respuestaCorrecta: 1
},
{
pregunta: "En el contexto de un filtro anti-spam bayesiano, ¿qué representa P(Spam | Palabra)?",
opciones: [
"La probabilidad a priori de recibir cualquier correo",
"La probabilidad a posteriori de que un correo sea spam dado que contiene cierta palabra",
"La frecuencia total de palabras en el diccionario",
"La probabilidad de que el servidor esté inactivo"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué condición debe cumplir el denominador P(B) para aplicar la fórmula de probabilidad condicional P(A|B)?",
opciones: [
"P(B) = 0",
"P(B) > 0",
"P(B) = 1",
"P(B) < 0"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "Si dos eventos A y B son estadísticamente independientes, ¿a qué es igual la probabilidad condicional P(A | B)?",
opciones: [
"0",
"P(A)",
"P(B)",
"P(A) + P(B)"
],
respuestaCorrecta: 1
},
{
pregunta: "En la expresión del Teorema de Bayes P(A|B) = [P(B|A)·P(A)] / P(B), ¿cómo se denomina el término P(A)?",
opciones: [
"Probabilidad a posteriori",
"Probabilidad a priori",
"Verosimilitud marginal",
"Desviación condicional"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué ocurre con la probabilidad conjunta P(A ∩ B) cuando A y B son eventos independientes?",
opciones: [
"P(A ∩ B) = P(A) + P(B)",
"P(A ∩ B) = P(A) · P(B)",
"P(A ∩ B) = P(A) / P(B)",
"P(A ∩ B) = 0"
],
respuestaCorrecta: 1
},
{
pregunta: "En el contexto de un filtro anti-spam bayesiano, ¿qué representa P(Spam | Palabra)?",
opciones: [
"La probabilidad a priori de recibir cualquier correo",
"La probabilidad a posteriori de que un correo sea spam dado que contiene cierta palabra",
"La frecuencia total de palabras en el diccionario",
"La probabilidad de que el servidor esté inactivo"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué condición debe cumplir el denominador P(B) para aplicar la fórmula de probabilidad condicional P(A|B)?",
opciones: [
"P(B) = 0",
"P(B) > 0",
"P(B) = 1",
"P(B) < 0"
],
respuestaCorrecta: 1
}
],
retoPractico: {
tipo: "ordenar",
titulo: "Ordena los pasos para aplicar el Teorema de Bayes en un filtro anti-spam",
instrucciones: "Arrastra y ordena la secuencia lógica para actualizar la probabilidad de spam al detectar una palabra sospechosa.",
items: [
{ id: "b4", texto: "Dividir la rama favorable entre la probabilidad total: P(Spam | Palabra) = [P(Palabra | Spam)·P(Spam)] / P(Palabra)." },
{ id: "b1", texto: "Definir la probabilidad a priori P(Spam) y su complemento P(No Spam) = 1 - P(Spam)." },
{ id: "b3", texto: "Calcular la probabilidad total de la evidencia P(Palabra) sumando todas las ramas del árbol." },
{ id: "b2", texto: "Identificar las verosimilitudes P(Palabra | Spam) y P(Palabra | No Spam)." }
],
respuestaCorrecta: ["b1", "b2", "b3", "b4"]
}
};