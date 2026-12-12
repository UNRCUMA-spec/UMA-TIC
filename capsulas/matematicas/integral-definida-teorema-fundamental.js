export default {
  id: 39,
  idOriginalReferencia: 15,
  vista: "redisenada",
  titulo: "La Integral Definida y el Teorema Fundamental del Cálculo",
  area: "Matemáticas y ciencias básicas",
  subarea: "Cálculo Integral",
  duracion: "10 min",
  nivel: "Intermedio",
  formato: "Video",
  tags: [
    "Cálculo Integral",
    "Teorema Fundamental",
    "Regla de Barrow",
    "Área bajo la curva",
    "Matemáticas"
  ],
  competenciaTemaCentral: "Cálculo Integral / Integral definida, Regla de Barrow y acumulación de magnitudes",
  objetivoAprendizaje: "Relacionar la antiderivada con el cálculo exacto del área bajo una curva mediante el Teorema Fundamental del Cálculo para determinar cantidades acumuladas en un lapso de 10 minutos.",
  explicacion: "La integral definida permite calcular el efecto acumulado de una tasa de cambio continua en un intervalo [a, b] (distancia a partir de velocidad, megabytes descargados a partir de tasa de transferencia o trabajo físico). Conecta las dos mitades del cálculo —derivar e integrar— a través del Teorema Fundamental del Cálculo y la Regla de Barrow. Explora las propiedades esenciales, los dos teoremas y los trucos de resolución desplegando cada sección:",
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "crzLWjZaJV4",
  videoTitulo: "Integral definida, teorema fundamental y regla de Barrow para la PAU de Matemáticas II",
  urlVideo: "https://youtu.be",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4">
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-700">Cápsula Interactiva · ∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) - F(a)</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      La Integral Definida y el Teorema Fundamental del Cálculo
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para comprender la acumulación de magnitudes, dominar la Regla de Barrow y evitar errores de signo.
    </p>
  </div>

  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-chart-area text-3xl text-slate-800"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Integral Definida y Regla de Barrow</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar los teoremas, propiedades y consejos clave</p>
  </div>

  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Integral Definida y Propiedades Clave -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-violet-300">1</span>
          Suma de Riemann, Área Neta y Propiedades
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>La integral definida representa el límite de infinitos rectángulos de ancho <strong>Δx → 0</strong> bajo una curva continua <strong>f(x)</strong> en <strong>[a, b]</strong>, midiendo la acumulación total de una tasa de cambio.</p>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong>Área con signo (Área Neta):</strong> Si la curva está sobre el eje X, aporta valor positivo; si está por debajo (<strong>f(x) &lt; 0</strong>), resta.</li>
          <li><strong>Límites iguales:</strong> Si el inicio y el fin coinciden, no hay ancho de intervalo: <strong>∫<sub>a</sub><sup>a</sup> f(x) dx = 0</strong>.</li>
          <li><strong>Inversión de límites:</strong> Al intercambiar los extremos de integración, el resultado cambia de signo: <strong>∫<sub>a</sub><sup>b</sup> f(x) dx = -∫<sub>b</sub><sup>a</sup> f(x) dx</strong>.</li>
          <li><strong>Aditividad en intervalos:</strong> Puedes partir la integral en cualquier punto intermedio <strong>c</strong>: <strong>∫<sub>a</sub><sup>b</sup> f(x) dx = ∫<sub>a</sub><sup>c</sup> f(x) dx + ∫<sub>c</sub><sup>b</sup> f(x) dx</strong>.</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Los Dos Teoremas Fundamentales (Regla de Barrow) -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300">2</span>
          Teorema Fundamental del Cálculo y Regla de Barrow
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div>
          <strong>1° Teorema Fundamental (Derivar una integral):</strong> Si defines una función de acumulación <strong>G(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt</strong>, su derivada es directamente la función original sin necesidad de integrar:
          <div class="bg-cyan-50/80 p-2 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
            G'(x) = f(x) &nbsp;|&nbsp; Con límite g(x): f(g(x)) · g'(x)
          </div>
        </div>
        <div>
          <strong>2° Teorema Fundamental (Regla de Barrow):</strong> Si <strong>F(x)</strong> es una antiderivada o primitiva de <strong>f(x)</strong> (es decir, <strong>F'(x) = f(x)</strong>), la integral definida se evalúa restando sus extremos:
          <div class="bg-cyan-50/80 p-2 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
            ∫<sub>a</sub><sup>b</sup> f(x) dx = [ F(x) ]<sub>a</sub><sup>b</sup> = F(b) - F(a)
          </div>
          <p class="text-[11px] text-slate-600">Nota: La constante de integración <strong>+ C</strong> desaparece automáticamente porque <em>(F(b) + C) - (F(a) + C) = F(b) - F(a)</em>.</p>
        </div>
      </div>
    </details>

    <!-- Acordeón 3: Trucos y Recomendaciones para Resolver sin Errores -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/70 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300">3</span>
          Trucos, Consejos y Errores Frecuentes (Meta: 10 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-slate-600 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-violet-50/70 p-2.5 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-slate-900 block">A. Trucos para ahorrar tiempo en cálculo</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>Simetría en intervalos [-a, a]:</strong> Si la función es <strong>impar</strong> (ej. <em>x³</em> o <em>sen(x)</em>) en un intervalo simétrico como <em>[-3, 3]</em>, la integral vale <strong>0</strong> al instante. Si es <strong>par</strong> (ej. <em>x²</em> o <em>cos(x)</em>), calcula el doble de la mitad positiva: <strong>2 · ∫<sub>0</sub><sup>a</sup> f(x) dx</strong>.</li>
            <li><strong>Cambio de variable en definidas:</strong> Transforma también los límites <em>a</em> y <em>b</em> a la nueva variable <em>u(a)</em> y <em>u(b)</em>; así evalúas directo en <em>u</em> sin tener que regresar a <em>x</em>.</li>
            <li><strong>Valor Medio Integral:</strong> El promedio de una función continua en <em>[a, b]</em> es simplemente <strong>f<sub>prom</sub> = [1 / (b - a)] · ∫<sub>a</sub><sup>b</sup> f(x) dx</strong>.</li>
          </ul>
        </div>
        <div class="space-y-1.5">
          <strong class="text-slate-900 block">B. Los 4 errores que más puntos quitan (¡Evítalos!)</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong>Confundir integral definida con área geométrica:</strong> Si te piden el <em>área total</em> encerrada y la función cruza el eje X (ej. <em>sen(x)</em> en <em>[0, 2π]</em>), parte la integral en las raíces y suma sus <strong>valores absolutos</strong>; si no lo haces, las áreas positivas y negativas se cancelan.</li>
            <li><strong>Restar al revés en Barrow:</strong> Siempre es límite superior menos límite inferior: <strong>F(b) - F(a)</strong>, nunca <em>F(a) - F(b)</em>.</li>
            <li><strong>Olvidar paréntesis al restar F(a):</strong> Cuando <em>F(a)</em> tiene varios términos o signos negativos, encierra todo entre corchetes: <strong>F(b) - [ ... ]</strong>.</li>
• 
Añadir "+ C" al final: Una integral definida da como resultado un número real, jamás una familia de funciones con + C.
`,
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
pregunta: "Si f(t) representa la velocidad instantánea de descarga (en MB/s) en función del tiempo t, ¿qué representa la integral definida de f(t) desde t = 0 hasta t = 10?",
opciones: [
"La aceleración máxima de la red",
"El total de megabytes (MB) descargados en esos 10 segundos",
"El tiempo promedio de latencia",
"La tasa de pérdida de paquetes"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es el valor de la integral definida ∫ₐᵃ f(x) dx cuando los límites de integración inferior y superior son iguales?",
opciones: [
"1",
"0",
"f(a)",
"2f(a)"
],
respuestaCorrecta: 1
},
{
pregunta: "Según el Segundo Teorema Fundamental del Cálculo (Regla de Barrow), ¿cómo se evalúa ∫ₐᵇ f(x) dx si F(x) es una primitiva de f(x)?",
opciones: [
"F(a) - F(b)",
"F(b) - F(a)",
"F(b) + F(a) + C",
"f'(b) - f'(a)"
],
respuestaCorrecta: 1
},
{
pregunta: "Aplicando la propiedad de simetría en intervalos [-a, a], ¿cuál es el valor inmediato de ∫₋₃³ x³ dx sin necesidad de hacer cálculos extensos?",
opciones: [
"162",
"0 (porque f(x) = x³ es una función impar en un intervalo simétrico)",
"27",
"-81"
],
respuestaCorrecta: 1
},
{
pregunta: "Si se define la función acumulada G(x) = ∫₀ˣ cos(t) dt, ¿cuál es su derivada G'(x) según el Primer Teorema Fundamental del Cálculo?",
opciones: [
"sen(x)",
"cos(x)",
"-sen(x)",
"cos(x) - 1"
],
respuestaCorrecta: 1
}
],
quiz: [
{
pregunta: "Si f(t) representa la velocidad instantánea de descarga (en MB/s) en función del tiempo t, ¿qué representa la integral definida de f(t) desde t = 0 hasta t = 10?",
opciones: [
"La aceleración máxima de la red",
"El total de megabytes (MB) descargados en esos 10 segundos",
"El tiempo promedio de latencia",
"La tasa de pérdida de paquetes"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es el valor de la integral definida ∫ₐᵃ f(x) dx cuando los límites de integración inferior y superior son iguales?",
opciones: [
"1",
"0",
"f(a)",
"2f(a)"
],
respuestaCorrecta: 1
},
{
pregunta: "Según el Segundo Teorema Fundamental del Cálculo (Regla de Barrow), ¿cómo se evalúa ∫ₐᵇ f(x) dx si F(x) es una primitiva de f(x)?",
opciones: [
"F(a) - F(b)",
"F(b) - F(a)",
"F(b) + F(a) + C",
"f'(b) - f'(a)"
],
respuestaCorrecta: 1
},
{
pregunta: "Aplicando la propiedad de simetría en intervalos [-a, a], ¿cuál es el valor inmediato de ∫₋₃³ x³ dx sin necesidad de hacer cálculos extensos?",
opciones: [
"162",
"0 (porque f(x) = x³ es una función impar en un intervalo simétrico)",
"27",
"-81"
],
respuestaCorrecta: 1
},
{
pregunta: "Si se define la función acumulada G(x) = ∫₀ˣ cos(t) dt, ¿cuál es su derivada G'(x) según el Primer Teorema Fundamental del Cálculo?",
opciones: [
"sen(x)",
"cos(x)",
"-sen(x)",
"cos(x) - 1"
],
respuestaCorrecta: 1
}
],
cuestionarioAutoevaluacion: [
{
pregunta: "Si f(t) es la velocidad de descarga en MB/s, ¿qué representa su integral de t=0 a t=10?",
opciones: [
"A) La aceleración de la red",
"B) El total de megabytes descargados",
"C) La latencia promedio"
],
respuestaCorrecta: 1
},
{
pregunta: "Según la Regla de Barrow, ¿a qué equivale ∫ₐᵇ f(x)dx si F'(x) = f(x)?",
opciones: [
"A) F(a) + F(b)",
"B) F(b) - F(a)",
"C) f(b) - f(a)"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Cuál es el valor de la integral definida ∫ₐᵃ f(x)dx cuando los límites inferior y superior son iguales?",
opciones: [
"A) 1",
"B) 0",
"C) f(a)"
],
respuestaCorrecta: 1
}
]
};