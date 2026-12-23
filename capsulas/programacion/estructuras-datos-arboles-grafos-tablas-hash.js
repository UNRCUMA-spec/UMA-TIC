export default {
    orden: 23,
    vista: 'redisenada',
    titulo: "Árboles, grafos y tablas hash",
    imagenPortada: "assets/images/portadas/portada-estructuras-arboles-grafos-hash.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Ilustración de un árbol jerárquico, un grafo y una tabla hash clave-valor.",
    area: "Programación y desarrollo de software",
    duracion: "10 a 15 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual, video y laboratorio",
    tags: ["EstructurasDeDatos", "Árboles", "Grafos", "Hash", "Complejidad"],
    explicacion: `Los árboles, grafos y tablas hash representan relaciones distintas. Un árbol jerarquiza elementos a partir de una raíz y caminos padre-hijo, sin ciclos en su definición usual. Un grafo modela relaciones más generales entre vértices mediante aristas y puede ser dirigido o no dirigido, ponderado o no, y contener ciclos.

<br><br><strong>Árboles:</strong> Un árbol binario tiene a lo sumo dos hijos por nodo. En un árbol binario de búsqueda (BST), una relación de claves permite buscar siguiendo izquierda o derecha. En el mejor caso equilibrado, la altura es aproximadamente logarítmica y muchas operaciones son O(log n); en una BST degenerada pueden parecer una lista y ser O(n). Por eso existen árboles balanceados, que mantienen esa altura acotada con reglas de balanceo.

<br><strong>Recorridos:</strong> Preorden visita raíz antes de hijos, inorden visita el subárbol izquierdo, raíz y derecho, y postorden visita hijos antes de la raíz. Los recorridos por niveles usan una cola y visitan nodos por distancia desde la raíz.

<br><strong>Grafos:</strong> Una matriz de adyacencia representa relaciones con una tabla n×n y puede ocupar O(n²); una lista de adyacencia usa O(n + m) para muchos grafos dispersos. BFS usa una cola y encuentra distancias mínimas por cantidad de aristas en grafos no ponderados. DFS usa recursión o una pila y es útil para exploración y detección de componentes. Para pesos no negativos, Dijkstra encuentra caminos mínimos; para pesos negativos no debe usarse sin considerar los pre-requisitos adecuados.

<br><strong>Tablas hash:</strong> Una tabla hash transforma una clave en un índice mediante una función hash y una ubicación base. Una buena distribución reduce agrupamientos. Si varias claves llegan al mismo índice existe una colisión: se puede resolver por encadenamiento o direccionamiento abierto. Las operaciones promedio pueden ser O(1), pero el peor caso depende de colisiones, calidad del hash y implementación. No basta con usar un objeto o Map; deben considerarse claves mutables, distribución y equivalencia.

<br><strong>Trade-offs:</strong> Árboles mantienen relaciones y orden, grafos relaciones arbitrarias y hash búsquedas clave-valor eficientes sin garantizar recorrido ordenado. Elegir no significa “más rápido siempre”, sino qué operaciones y relaciones necesita el problema.`,
    ejemploResuelto: {
        titulo: "Recuperar una calificación por código",
        pasos: [
            "Usar el código de estudiante como clave.",
            "Calcular un índice con una función hash.",
            "Resolver una colisión si otro código produjo el mismo índice.",
            "Buscar por igualdad de clave, no solo por índice."
        ],
        codigo: "const notas = new Map();\nnotas.set(\"A-123\", 8);\nconsole.log(notas.get(\"A-123\")); // 8",
        resultado: "El Map proporciona operaciones clave-valor con comportamiento promedio eficiente; su implementación interna puede usar tablas hash."
    },
    ideasClave: [
        "Un árbol jerarquiza nodos y puede tener recorridos específicos.",
        "Un grafo permite relaciones generales y puede contener ciclos.",
        "Una tabla hash busca por clave en promedio eficiente y resuelve colisiones.",
        "El peor caso y el balanceo son tan importantes como el caso promedio."
    ],
    retoAplicacion: {
        pregunta: "Necesitas representar conexiones de tren entre ciudades, algunas en ambas direcciones y con distancia. ¿Qué estructura conviene y qué algoritmo podrías usar para el camino mínimo?",
        respuesta: "Un grafo ponderado no dirigido; una lista de adyacencia suele ser adecuada si hay pocas rutas. Para pesos no negativos, Dijkstra puede encontrar el camino mínimo."
    },
    descripcionRecurso: "Relaciones jerárquicas, de grafo y clave-valor.",
    recursoHtml: `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src="assets/images/portadas/portada-estructuras-arboles-grafos-hash.svg"
             alt="Ilustración de un árbol, un grafo y una tabla hash"
             class="w-full">
            <figcaption class="px-4 pb-4 text-sm text-slate-600">Cada estructura representa relaciones diferentes: jerarquía, conectividad general y asociación clave-valor.</figcaption>
        </figure>
        <div class="grid gap-4 lg:grid-cols-3">
            <section class="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <h4 class="font-bold text-amber-950">Árbol</h4>
                <p class="mt-3 text-center text-sm">8<br>├─ 3<br>└─ 10<br>&nbsp;&nbsp;└─ 14</p>
            </section>
            <section class="rounded-xl border border-cyan-200 bg-cyan-50 p-4">
                <h4 class="font-bold text-cyan-950">Grafo</h4>
                <p class="mt-3 rounded bg-white p-3 text-center text-sm">A — B — C<br>└────D</p>
            </section>
            <section class="rounded-xl border border-rose-200 bg-rose-50 p-4">
                <h4 class="font-bold text-rose-950">Tabla hash</h4>
                <p class="mt-3 rounded bg-white p-3 text-center text-sm">hash(clave) → índice → valor</p>
            </section>
        </div>
    `,
    videoId: "rM-Iv7uQyII",
    videoTitulo: "ESTRUCTURAS DE DATOS AVANZADAS: TABLAS HASH, ÁRBOLES Y GRAFOS — FERNANDOSCO (video en español, aprox. 10 min)",
    ejercicioPregunta: "¿Cuál afirmación describe mejor una tabla hash?",
    opciones: [
        "A) Siempre mantiene las claves en orden.",
        "B) Calcula una posición a partir de una clave y resuelve posibles colisiones.",
        "C) Solo puede almacenar números.",
        "D) Es un árbol cuyo único recorrido es inorden."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "Correcto: una clave se transforma en índice y las colisiones se manejan.",
    retroalimentacionIncorrecta: "Una tabla hash combina función hash, ubicación y resolución de colisiones.",
    quiz: [
        {
            pregunta: "Una BST no balanceada puede degradarse a...",
            opciones: ["A) Una estructura con altura cercana a n y búsquedas O(n).", "B) Una cola circular.", "C) Una matriz siempre ordenada.", "D) Un grafo sin aristas."],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: sin balanceo, puede parecer una lista.",
            retroalimentacionIncorrecta: "Considera qué ocurre si las claves se insertan en orden creciente."
        },
        {
            pregunta: "¿Qué estructura es adecuada para relaciones arbitrarias entre vértices y posibles ciclos?",
            opciones: ["A) Una pila", "B) Un grafo", "C) Una tabla hash", "D) Un arreglo unidimensional"],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: el grafo modela vértices y aristas generales.",
            retroalimentacionIncorrecta: "Un grafo representa relaciones arbitrarias, dirigidas o no."
        },
        {
            pregunta: "¿Qué algoritmo encuentra distancias mínimas por cantidad de aristas en un grafo no ponderado?",
            opciones: ["A) BFS", "B) Hashing", "C) Inorden", "D) Quick sort"],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: BFS explora por niveles.",
            retroalimentacionIncorrecta: "BFS usa una cola para recorrer por niveles."
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Diseña una búsqueda por clave",
        instrucciones: "Escribe una solución breve en JavaScript que cree un Map, guarde \"ana\" con 7 y luego consulte su valor.",
        requeridas: ["NEW MAP()", "SET(", "\"ANA\"", "GET("],
        placeholder: "const notas = ...;"
    },
    actividadInteractiva: {
        instrucciones: "Escribe la operación para guardar y recuperar una calificación usando Map; luego explica por qué buscar por clave no significa recorrer todas las claves.",
        solucion: "const notas = new Map();\nnotas.set('ana', 7);\nconsole.log(notas.get('ana'));"
    },
    referencias: [
        { titulo: "Cormen et al. Introduction to Algorithms: árboles y grafos.", url: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/" },
        { titulo: "GeeksforGeeks. Hashing.", url: "https://www.geeksforgeeks.org/dsa/hashing-data-structure/" },
        { titulo: "MDN Web Docs. Map.", url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Map" },
        { titulo: "FERNANDOSCO. ESTRUCTURAS DE DATOS AVANZADAS: TABLAS HASH, ARBOLES Y GRAFOS (video en español, aprox. 10 min).", url: "https://www.youtube.com/watch?v=rM-Iv7uQyII" },
        { titulo: "GRAFOS en 5 minutos: ¿Qué es un grafo? (video complementario, aprox. 4 min).", url: "https://www.youtube.com/watch?v=_A9EpjnmZz4" },
        { titulo: "¿Qué son las TABLAS de HASH? (video complementario, aprox. 5 min).", url: "https://www.youtube.com/watch?v=LluB6jU-SwY" }
    ]
};
