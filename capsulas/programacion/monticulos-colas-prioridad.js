export default {
    orden: 24,
    vista: 'redisenada',

    titulo: "Montículos binarios y colas de prioridad",
    imagenPortada: "assets/images/portadas/portada-monticulos-colas-prioridad.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Montículo mínimo completo representado como árbol y como arreglo.",
    area: "Programación y desarrollo de software",
    duracion: "9 a 12 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual, video y laboratorio",
    tags: ["EstructurasDeDatos", "Montículos", "Heap", "ColaDePrioridad", "Complejidad"],
    explicacion: `Una cola FIFO retira los elementos según el orden de llegada. Cuando el sistema debe atender primero el trabajo más urgente, la antigüedad no basta: necesita una <strong>cola de prioridad</strong>. Un montículo binario es una estructura frecuente para implementar esa interfaz y recuperar eficientemente el elemento de mayor o menor prioridad.

<br><br><strong>Propiedad de montículo:</strong> En un min-heap, cada padre tiene prioridad menor o igual que sus hijos; por eso el mínimo está en la raíz. En un max-heap, cada padre es mayor o igual que sus hijos, así que la raíz contiene el máximo. La propiedad solo relaciona padres e hijos: <strong>un heap no mantiene todos los elementos en orden global</strong>.

<br><strong>Árbol binario completo:</strong> Un heap binario llena cada nivel antes de comenzar el siguiente y ocupa las posiciones del último nivel de izquierda a derecha. Esa forma permite guardarlo en un arreglo sin enlaces explícitos. Con índices desde cero, el padre del índice <code>i</code> está en <code>floor((i - 1) / 2)</code>; sus hijos se ubican en <code>2i + 1</code> y <code>2i + 2</code>, si existen.

<br><strong>Insertar y subir:</strong> Una inserción agrega el elemento al final para conservar el árbol completo. Si rompe la relación con su padre, se intercambia hacia arriba hasta restaurar la propiedad. La altura de un árbol completo es logarítmica, así que insertar cuesta <code>O(log n)</code>.

<br><strong>Retirar la raíz y bajar:</strong> Para extraer el mínimo de un min-heap, se guarda la raíz, se mueve el último elemento a esa posición y se reduce el tamaño. Después se intercambia hacia abajo con el hijo de menor prioridad hasta recuperar la propiedad. Consultar la raíz sin retirarla cuesta <code>O(1)</code>; extraerla cuesta <code>O(log n)</code>.

<br><strong>Construcción y costos:</strong> Insertar n elementos uno por uno cuesta <code>O(n log n)</code> en total. Una construcción bottom-up, que repara los nodos desde las hojas hacia la raíz, puede formar el heap en <code>O(n)</code>. Eliminar una prioridad arbitraria o encontrar un elemento que no está en la raíz no es automáticamente <code>O(log n)</code>; puede requerir búsqueda lineal si no hay índices auxiliares.

<br><strong>Prioridad y empates:</strong> Define qué significa un valor prioritario, por ejemplo, un número menor representa una tarea más urgente. Si dos elementos empatan, el heap no garantiza por sí solo cuál sale primero. Si se necesita estabilidad, agrega un contador de llegada como segundo criterio. También valida entradas y casos vacíos antes de consultar o retirar la raíz.

<br><strong>Casos de uso:</strong> Planificación de trabajos, eventos próximos, selección repetida del elemento menor o mayor y algoritmos como Dijkstra. Para una cola de prioridad, el heap suele equilibrar bien insertar y extraer; si el conjunto es pequeño o las operaciones difieren, otra representación puede ser más simple o conveniente.`,
    ejemploResuelto: {
        titulo: "Atiende primero la tarea más urgente",
        pasos: [
            "Define que un número de prioridad menor representa mayor urgencia.",
            "Inserta las tareas en un min-heap; no es necesario ordenar toda la colección.",
            "Consulta la raíz para conocer la prioridad mínima sin retirarla.",
            "Extrae la raíz para atenderla y deja que el heap restaure su propiedad."
        ],
        codigo: `import heapq

tareas = []
heapq.heappush(tareas, (3, "documentar"))
heapq.heappush(tareas, (1, "corregir error"))
heapq.heappush(tareas, (2, "revisar prueba"))

prioridad, tarea = heapq.heappop(tareas)
print(prioridad, tarea)  # 1 corregir error`,
        resultado: "La tarea con prioridad 1 se extrae primero. heapq es un min-heap; el número menor tiene prioridad antes que los mayores."
    },
    ideasClave: [
        "Una cola de prioridad define qué elemento sale primero; no necesariamente es FIFO.",
        "Un heap binario es completo y mantiene una relación local entre cada padre y sus hijos.",
        "La raíz se consulta en O(1); insertar y extraer la raíz requieren O(log n).",
        "Un heap no equivale a una colección completamente ordenada ni acelera cualquier búsqueda."
    ],
    retoAplicacion: {
        pregunta: "Después de insertar una nueva prioridad en un min-heap, el arreglo no queda ordenado de menor a mayor. ¿Significa que el heap está mal?",
        respuesta: "No necesariamente. Un heap solo exige que cada padre sea menor o igual que sus hijos; los nodos de distintas ramas no tienen que estar ordenados entre sí. Verifica la propiedad padre-hijo y que la forma del árbol siga siendo completa."
    },
    descripcionRecurso: "El mismo min-heap se observa como árbol completo y como arreglo con índices relacionados.",
    recursoHtml: `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src="assets/images/portadas/portada-monticulos-colas-prioridad.svg"
             alt="Min-heap con raíz 2, hijos 5 y 7, y correspondencia con el arreglo por niveles"
             class="w-full">
            <figcaption class="px-4 pb-4 text-sm text-slate-600">La raíz guarda la prioridad mínima; el arreglo representa los niveles de izquierda a derecha.</figcaption>
        </figure>
        <div class="grid gap-3 md:grid-cols-3">
            <section class="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <h3 class="font-bold text-amber-950">Consultar raíz</h3>
                <p class="mt-2 text-sm text-slate-700">La prioridad mínima está disponible en el índice 0: <code>O(1)</code>.</p>
            </section>
            <section class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <h3 class="font-bold text-blue-950">Insertar</h3>
                <p class="mt-2 text-sm text-slate-700">Agregar al final y subir por los padres: <code>O(log n)</code>.</p>
            </section>
            <section class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <h3 class="font-bold text-violet-950">Extraer raíz</h3>
                <p class="mt-2 text-sm text-slate-700">Mover el último elemento y bajarlo: <code>O(log n)</code>.</p>
            </section>
        </div>`,
    videoId: "udZcgpg-Ss0",
    videoTitulo: "Árboles de heap y colas de prioridad — OdeN",
    ejercicioPregunta: "En un min-heap, ¿dónde se encuentra el elemento de prioridad mínima?",
    opciones: [
        "A) En la raíz.",
        "B) Siempre en el último índice del arreglo.",
        "C) En cualquier hoja elegida al azar.",
        "D) En la posición media del arreglo."
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "Correcto: la propiedad de min-heap garantiza que la raíz contiene el mínimo.",
    retroalimentacionIncorrecta: "En un min-heap cada padre es menor o igual que sus hijos, por lo que el mínimo queda arriba.",
    quiz: [
        {
            pregunta: "¿Qué propiedad distingue a un min-heap?",
            opciones: [
                "A) Todo el arreglo queda ordenado de menor a mayor.",
                "B) Cada padre es menor o igual que sus hijos.",
                "C) Cada hoja tiene dos hijos.",
                "D) El árbol puede tener huecos en cualquier nivel."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: la propiedad padre-hijo mantiene el mínimo en la raíz, sin ordenar por completo cada nivel.",
            retroalimentacionIncorrecta: "El heap conserva una relación local entre padres e hijos y además mantiene forma completa."
        },
        {
            pregunta: "¿Cuál es el costo usual de insertar un elemento en un heap binario?",
            opciones: [
                "A) O(1) en todos los casos.",
                "B) O(log n), porque puede subir por la altura del árbol.",
                "C) O(n²), porque ordena todas las parejas.",
                "D) O(2ⁿ)."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: el elemento puede subir como máximo por la altura logarítmica del heap.",
            retroalimentacionIncorrecta: "La reparación sigue un camino entre una hoja y la raíz."
        },
        {
            pregunta: "¿Qué puede afirmarse al retirar la raíz de un heap?",
            opciones: [
                "A) El resto de los elementos queda necesariamente ordenado.",
                "B) Se sustituye con el último elemento y se restaura la propiedad hacia abajo.",
                "C) Se elimina todo el nivel de hojas.",
                "D) La operación siempre es O(1), sin importar el tamaño."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: el último elemento ocupa temporalmente la raíz y se desplaza para reparar el heap.",
            retroalimentacionIncorrecta: "El heap mantiene su forma completa y repara la relación padre-hijo desde la raíz."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Restaura un min-heap",
        instrucciones: "Ordena los pasos al extraer la raíz de un min-heap.",
        items: [
            { id: "repair", texto: "Baja el elemento intercambiándolo con el hijo menor hasta restaurar la propiedad." },
            { id: "save", texto: "Guarda el valor de la raíz para devolverlo." },
            { id: "move", texto: "Mueve el último elemento a la raíz y reduce el tamaño." },
            { id: "return", texto: "Devuelve el valor que estaba en la raíz." }
        ],
        respuestaCorrecta: ["save", "move", "repair", "return"]
    },
    actividadInteractiva: {
        instrucciones: "Inserta las prioridades 7, 3, 5 y 1 en un min-heap. Después de cada inserción, dibuja el árbol y verifica que cada padre sea menor o igual que sus hijos.",
        solucion: "Una representación válida después de insertar los cuatro valores es [1, 3, 5, 7]. El arreglo representa el recorrido por niveles; el orden total del arreglo no es un requisito general del heap, aunque esta secuencia concreta también haya quedado ordenada."
    },
    referencias: [
        {
            titulo: "OdeN. Árboles de heap y colas de prioridad (video en español).",
            url: "https://www.youtube.com/watch?v=udZcgpg-Ss0"
        },
        {
            titulo: "Python. heapq — Heap queue algorithm.",
            url: "https://docs.python.org/3/library/heapq.html"
        },
        {
            titulo: "GeeksforGeeks. Binary Heap.",
            url: "https://www.geeksforgeeks.org/dsa/binary-heap/"
        }
    ]
};
