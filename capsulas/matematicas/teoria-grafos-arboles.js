export default {
  id: 37,
  idOriginalReferencia: 13,
  vista: "redisenada",
  titulo: "Teoría de Grafos: Representación, Caminos y Árboles",
  area: "Matemáticas y ciencias básicas",
  subarea: "Matemáticas Discretas",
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
    "Matemáticas Discretas",
    "Grafos",
    "Estructuras de Datos",
    "Redes",
    "Árboles"
  ],
  competenciaTemaCentral: "Matemáticas Discretas / Grafos G=(V,E), grados de vértices y árboles conexos",
  objetivoAprendizaje: "Identificar los elementos formales de un grafo, aplicar el Teorema del Apretón de Manos y determinar las propiedades estructurales de los árboles en redes de datos en un lapso de 10 minutos.",
  explicacion: `<div class="bg-gradient-to-r from-fuchsia-50 via-violet-50 to-amber-50 p-4 rounded-xl border-2 border-violet-300 text-slate-700 text-xs sm:text-sm leading-relaxed space-y-2 shadow-sm">
    <p>
      Un <strong class="text-fuchsia-800">grafo G = (V, E)</strong> es una estructura matemática formada por un conjunto de <strong class="text-violet-800">vértices (V)</strong> y un conjunto de <strong class="text-cyan-800">aristas (E)</strong> que modelan redes de comunicación, rutas GPS, sistemas de archivos y dependencias de software.
    </p>
    <p>
      Su análisis se apoya en el <span class="bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded border border-amber-300">Teorema del Apretón de Manos</span> y en las propiedades de los árboles conexos acíclicos. Explora cada bloque interactivo:
    </p>
  </div>`,
  tipoRecursoVisual: "Video Breve YouTube",
  videoId: "uzCpIrKfvNY",
  videoTitulo: "Ejercicio con grafos (árbol) — Relación entre vértices y aristas",
  urlVideo: "https://youtu.be/uzCpIrKfvNY?si=aGpUPxXPqLSlS2R3",
  recursoHtml: `<div class="bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50 p-6 rounded-2xl border-2 border-fuchsia-400 space-y-4 shadow-sm">
  <!-- Tarjeta Cabecera -->
  <div class="bg-white/95 p-4 rounded-xl border-2 border-violet-400 shadow-sm text-center space-y-2">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-50 to-amber-50 border border-amber-300">
      <span class="w-2 h-2 rounded-full bg-fuchsia-600"></span>
      <span class="text-[11px] font-semibold text-slate-800">Cápsula Interactiva · G = (V, E) · Σ deg(v) = 2|E| · |E| = |V| - 1</span>
    </div>
    <h3 class="font-bold text-slate-900 text-base sm:text-lg leading-snug">
      Teoría de Grafos: Representación, Caminos y Árboles
    </h3>
    <p class="text-xs text-slate-600 max-w-xl mx-auto">
      Una experiencia de microaprendizaje para calcular grados de nodos, representar redes en código y resolver problemas de árboles.
    </p>
  </div>

  <!-- Ícono Central y Subtítulo -->
  <div class="text-center space-y-2">
    <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-50 to-cyan-50 border-2 border-violet-500 shadow-sm mx-auto">
      <i class="fas fa-diagram-project text-3xl text-fuchsia-700"></i>
    </div>
    <h4 class="font-bold text-slate-900 text-base">Guía Interactiva: Grafos, Grados y Árboles Conexos</h4>
    <p class="text-xs text-slate-600">Haz clic en cada botón para desplegar los teoremas fundamentales, las fórmulas de árboles y los trucos de programación</p>
  </div>

  <!-- Cascada de Acordeones (Fuchsia / Violet / Cyan / Amber) -->
  <div class="space-y-2.5 text-left max-w-xl mx-auto">
    <!-- Acordeón 1: Definición Formal y Teorema del Apretón de Manos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-fuchsia-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-fuchsia-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 shadow-xs">1</span>
          Elementos del Grafo y Teorema del Apretón de Manos
        </span>
        <i class="fas fa-chevron-down text-xs text-fuchsia-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-amber-200 bg-white space-y-2.5 leading-relaxed">
        <p>Un grafo <strong>G = (V, E)</strong> puede ser <strong class="text-fuchsia-800">no dirigido</strong> (enlaces bidireccionales) o <strong class="text-violet-800">dirigido / dígrafo</strong> (enlaces con flecha de origen a destino):</p>
        <div class="bg-gradient-to-r from-cyan-50 to-amber-50 p-2.5 rounded-lg border-2 border-cyan-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">
          Σ deg(v) = 2 · |E|
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-cyan-800">Grado de un vértice deg(v):</strong> Número de aristas que inciden en ese nodo (un bucle o lazo suma <strong>2</strong> al grado).</li>
          <li><strong class="text-fuchsia-800">Suma siempre par:</strong> Como cada arista conecta dos extremos, la suma total de grados en cualquier grafo no dirigido siempre es un <span class="bg-amber-100 text-amber-900 font-bold px-1 rounded">número par</span>.</li>
          <li><strong class="text-violet-800">Corolario clave:</strong> En todo grafo, la cantidad de vértices que tienen <em>grado impar</em> siempre es un número par (0, 2, 4...).</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 2: Árboles Conexos Acíclicos -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm" open>
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-violet-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-violet-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-cyan-300 shadow-xs">2</span>
          Árboles Conexos: Relación Vértices vs. Aristas
        </span>
        <i class="fas fa-chevron-down text-xs text-violet-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-cyan-200 bg-white space-y-2.5 leading-relaxed">
        <p>Un <strong class="text-fuchsia-800">árbol</strong> es un grafo no dirigido que es <strong class="text-violet-800">conexo</strong> (todos los nodos están comunicados) y <strong class="text-cyan-800">acíclico</strong> (no tiene caminos cerrados ni redundancias):</p>
        <div class="bg-amber-50/90 p-2.5 rounded-lg border-2 border-amber-300 text-center font-mono text-xs sm:text-sm font-bold text-slate-900 my-1">

          |E| = |V| - 1 &nbsp;&nbsp;⟺&nbsp;&nbsp; |V| = |E| + 1
        </div>
        <ul class="list-disc pl-4 space-y-1.5">
          <li><strong class="text-violet-800">Camino único:</strong> Entre cualquier par de vértices de un árbol existe un <strong>único camino simple</strong>. Si agregas una sola arista extra, se forma un ciclo; si quitas una arista, el árbol se desconecta.</li>
          <li><strong class="text-fuchsia-800">Ejemplo del video:</strong> Si un árbol T₁ tiene <strong>17 aristas</strong>, entonces tiene <code>|V₁| = 17 + 1 = 18</code> vértices. Si un segundo árbol T₂ tiene el doble de vértices (<code>|V₂| = 36</code>), entonces tendrá <code>|E₂| = 36 - 1 = 35</code> aristas.</li>
          <li><strong class="text-cyan-800">Hojas del árbol:</strong> Todo árbol con al menos 2 vértices tiene como mínimo <strong>2 vértices hoja</strong> (nodos terminales de grado 1).</li>
        </ul>
      </div>
    </details>

    <!-- Acordeón 3: Trucos de Representación y Resolución Rápida -->
    <details class="group bg-white rounded-xl border-2 border-violet-300 overflow-hidden shadow-sm">
      <summary class="flex items-center justify-between p-3.5 cursor-pointer font-semibold text-sm text-slate-800 hover:bg-cyan-50/80 transition-colors list-none">
        <span class="flex items-center gap-2.5">
          <span class="bg-cyan-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full border border-fuchsia-300 shadow-xs">3</span>
          Trucos de Representación en Código y Examen (Meta: 10 min)
        </span>
        <i class="fas fa-chevron-down text-xs text-cyan-700 transition-transform duration-200 group-open:rotate-180"></i>
      </summary>
      <div class="p-3.5 pt-2.5 text-xs text-slate-700 border-t-2 border-fuchsia-200 bg-white space-y-2.5 leading-relaxed">
        <div class="bg-gradient-to-r from-violet-50/80 to-fuchsia-50/80 p-3 rounded-lg border-2 border-fuchsia-300 space-y-1.5">
          <strong class="text-fuchsia-900 block">A. Cómo elegir estructura de datos en programación</strong>
          <ul class="list-disc pl-4 space-y-1">
            <li><strong class="text-violet-800">Lista de Adyacencia (O(|V| + |E|)):</strong> Ideal para <em>grafos dispersos</em> (pocas aristas, como redes viales o árboles), porque solo guarda los vecinos existentes y ahorra memoria.</li>
            <li><strong class="text-cyan-800">Matriz de Adyacencia (O(|V|²)):</strong> Ideal para <em>grafos densos</em> donde necesitas verificar en tiempo constante <strong>O(1)</strong> si existe conexión directa entre dos nodos <code>M[u][v] == 1</code>.</li>
          </ul>
        </div>
        <div class="bg-amber-50/80 p-3 rounded-lg border border-amber-300 space-y-1.5">
          <strong class="text-amber-950 block">B. Atajos para resolver ejercicios en segundos</strong>
          <ul class="list-disc pl-4 space-y-1">
• 
Descarte instantáneo de grafos imposibles: Si te dan una secuencia de grados cuya suma da un número impar (ej. grados 3, 2, 2), ese grafo es matemáticamente imposible por el Teorema del Apretón de Manos.
• 
Bosques (varios árboles): Si un grafo acíclico tiene k componentes conexas (un bosque de k árboles), la fórmula general es |E| = |V| - k.
`,
ejercicioPregunta: "¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
opciones: [
"8 aristas",
"7 aristas",
"16 aristas",
"6 aristas"
],
respuestaCorrecta: 1,
ejercicios: [
{
pregunta: "¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
opciones: [
"8 aristas",
"7 aristas",
"16 aristas",
"6 aristas"
],
respuestaCorrecta: 1
},
{
pregunta: "Si un grafo no dirigido tiene 5 aristas, ¿cuál es la suma de los grados de todos sus vértices según el Teorema del Apretón de Manos?",
opciones: [
"5",
"10",
"25",
"4"
],
respuestaCorrecta: 1
},
{
pregunta: "Siguiendo el procedimiento del video, si un árbol T₁ tiene 17 aristas, ¿cuántos vértices posee?",
opciones: [
"16 vértices",
"18 vértices",
"17 vértices",
"34 vértices"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué dos condiciones estructurales definen formalmente a un árbol en teoría de grafos?",
opciones: [
"Ser un grafo conexo y no contener ciclos (acíclico)",
"Tener todos sus vértices con grado par",
"Ser un grafo dirigido y completo",
"Tener el mismo número de vértices que de aristas"
],
respuestaCorrecta: 0
},
{
pregunta: "En programación y estructuras de datos, ¿cuál es la ventaja principal de representar un grafo disperso mediante una Lista de Adyacencia frente a una Matriz de Adyacencia?",
opciones: [
"Consume mucha menos memoria O(|V| + |E|) al almacenar únicamente las conexiones existentes",
"Garantiza que el grafo nunca tenga ciclos",
"Permite que los vértices tengan grados negativos",
"Elimina la necesidad de recorrer los vecinos"
],
respuestaCorrecta: 0
}
],
quiz: [
{
pregunta: "¿Cuántas aristas posee un árbol conexo no dirigido que tiene exactamente 8 vértices?",
opciones: [
"8 aristas",
"7 aristas",
"16 aristas",
"6 aristas"
],
respuestaCorrecta: 1
},
{
pregunta: "Si un grafo no dirigido tiene 5 aristas, ¿cuál es la suma de los grados de todos sus vértices según el Teorema del Apretón de Manos?",
opciones: [
"5",
"10",
"25",
"4"
],
respuestaCorrecta: 1
},
{
pregunta: "Siguiendo el procedimiento del video, si un árbol T₁ tiene 17 aristas, ¿cuántos vértices posee?",
opciones: [
"16 vértices",
"18 vértices",
"17 vértices",
"34 vértices"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué dos condiciones estructurales definen formalmente a un árbol en teoría de grafos?",
opciones: [
"Ser un grafo conexo y no contener ciclos (acíclico)",
"Tener todos sus vértices con grado par",
"Ser un grafo dirigido y completo",
"Tener el mismo número de vértices que de aristas"
],
respuestaCorrecta: 0
},
{
pregunta: "En programación y estructuras de datos, ¿cuál es la ventaja principal de representar un grafo disperso mediante una Lista de Adyacencia frente a una Matriz de Adyacencia?",
opciones: [
"Consume mucha menos memoria O(|V| + |E|) al almacenar únicamente las conexiones existentes",
"Garantiza que el grafo nunca tenga ciclos",
"Permite que los vértices tengan grados negativos",
"Elimina la necesidad de recorrer los vecinos"
],
respuestaCorrecta: 0
}
],
cuestionarioAutoevaluacion: [
{
pregunta: "¿Cuántas aristas posee un árbol conexo no dirigido con 8 vértices?",
opciones: [
"A) 8 aristas",
"B) 7 aristas (n - 1)",
"C) 16 aristas"
],
respuestaCorrecta: 1
},
{
pregunta: "Según el Teorema del Apretón de Manos, ¿a qué es igual la suma de los grados de todos los vértices?",
opciones: [
"A) Al número de vértices |V|",
"B) Al doble del número de aristas 2|E|",
"C) A |V| - 1"
],
respuestaCorrecta: 1
},
{
pregunta: "¿Qué característica distingue a un árbol respecto a un grafo general?",
opciones: [
"A) Es conexo y no contiene ciclos",
"B) Todos sus vértices tienen grado 4",
"C) Siempre es dirigido"
],
respuestaCorrecta: 0
}
],
retoPractico: {
tipo: "ordenar",
titulo: "Ordena los pasos para resolver el problema de árboles del video",
instrucciones: "Arrastra y ordena la secuencia lógica para determinar |V₁|, |V₂| y |E₂| a partir de |E₁| = 17.",
items: [
{ id: "t4", texto: "Calcular las aristas del segundo árbol restando 1: |E₂| = |V₂| - 1 = 36 - 1 = 35." },
{ id: "t1", texto: "Plantear la ecuación fundamental de todo árbol: |V| = |E| + 1." },
{ id: "t3", texto: "Calcular los vértices del segundo árbol duplicando el valor: |V₂| = 2 · |V₁| = 36." },
{ id: "t2", texto: "Sustituir |E₁| = 17 para hallar los vértices del primer árbol: |V₁| = 17 + 1 = 18." }
],
respuestaCorrecta: ["t1", "t2", "t3", "t4"]
}
};