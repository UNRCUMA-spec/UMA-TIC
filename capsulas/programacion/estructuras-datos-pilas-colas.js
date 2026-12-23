export default {
    orden: 22,
    vista: 'redisenada',
    titulo: "Pilas y colas: procesar con reglas de orden",
    imagenPortada: "assets/images/portadas/portada-estructuras-pilas-colas.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Ilustración de una pila LIFO y una cola FIFO con sus elementos de entrada y salida.",
    area: "Programación y desarrollo de software",
    duracion: "8 a 12 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual, video y laboratorio",
    tags: ["EstructurasDeDatos", "Pila", "Cola", "LIFO", "FIFO", "Algoritmos"],
    explicacion: `Las pilas y las colas restringen el orden en que se agregan y retiran elementos. Una pila sigue LIFO (<em>Last In, First Out</em>): el elemento agregado más recientemente es el primero que sale. Una cola sigue FIFO (<em>First In, First Out</em>): el primero que entra es el primero que sale.

<br><br><strong>Pila:</strong> Sus operaciones fundamentales son <code>push</code> para apilar, <code>pop</code> para desapilar y, a menudo, <code>top</code>/<code>peek</code> para consultar la cima sin retirarla. Llamadas de funciones, deshacer acciones, evaluación de expresiones y recorridos con backtracking son ejemplos. Intentar pop o peek sobre una pila vacía requiere una comprobación o excepción según la implementación.

<br><strong>Cola:</strong> Se agregan por el extremo trasero (enqueue) y se retiran por el frente (dequeue). Sirve para turnos de atención, trabajos pendientes y propagación por niveles. Una cola básica puede implementarse con arreglo más punteros; si se usa un arreglo y se eliminan elementos desplazándolos, dequeue puede volverse costoso. Una cola circular reutiliza posiciones.

<br><strong>Deque:</strong> Una cola de doble extremo permite insertar y retirar por ambos extremos. Es más general que pila y cola, pero no reemplaza la necesidad de elegir una interfaz según la semántica del problema.

<br><strong>Colas de prioridad:</strong> No siguen estrictamente el orden de llegada: cada elemento tiene prioridad y se retira primero el de mayor o menor prioridad. Se parecen a colas por su interfaz, pero su representación suele ser un montículo (heap).

<br><strong>Complejidad:</strong> En una implementación adecuada, push/pop y enqueue/dequeue tienen costo amortizado o constante según la estructura base. Las operaciones no deben confundirse con buscar un elemento arbitrario: en una pila o cola estándar, buscar fuera de los extremos no es su operación principal.`,
    ejemploResuelto: {
        titulo: "Simular una pila de paréntesis",
        pasos: [
            "Recorre la expresión de izquierda a derecha.",
            "Cuando encuentres una apertura, apílala.",
            "Cuando encuentres un cierre, verifica que haya una apertura y que sean compatibles.",
            "Al finalizar, la pila debe quedar vacía."
        ],
        codigo: "pila = []\nfor simbolo in \"([{}])\":\n    if simbolo in \"([{\": pila.push(simbolo)\n    else: verificar cierre == pila.pop()",
        resultado: "La pila recuerda cuáles aperturas deben cerrarse y en qué orden."
    },
    ideasClave: [
        "Pila: el último elemento agregado sale primero (LIFO).",
        "Cola: el primero agregado sale primero (FIFO).",
        "Las operaciones principales se realizan en extremos definidos.",
        "Cola circular y cola de prioridad resuelven necesidades distintas."
    ],
    retoAplicacion: {
        pregunta: "Un servidor recibe solicitudes y debe atenderlas en el orden exacto de llegada, pero el arreglo usado suele eliminar los elementos desplazando todo el resto. ¿Qué mejora conceptual propones?",
        respuesta: "Usar una cola con referencias de frente y final, una cola enlazada o una cola circular. Así el retiro no obliga a desplazar todas las solicitudes."
    },
    descripcionRecurso: "Pila LIFO y cola FIFO con sus extremos de entrada y salida.",
    recursoHtml: `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src="assets/images/portadas/portada-estructuras-pilas-colas.svg"
             alt="Ilustración de una pila LIFO y una cola FIFO"
             class="w-full">
            <figcaption class="px-4 pb-4 text-sm text-slate-600">En una pila sale primero la cima; en una cola sale primero el elemento que llegó antes.</figcaption>
        </figure>
        <div class="grid gap-4 md:grid-cols-2">
            <section class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <h4 class="font-bold text-violet-950">Pila — LIFO</h4>
                <div class="mx-auto mt-3 w-32 space-y-1 text-center text-sm">
                    <div class="rounded bg-violet-700 p-2 text-white">Cima: C</div>
                    <div class="rounded bg-white p-2">B</div>
                    <div class="rounded bg-white p-2">A</div>
                </div>
                <p class="mt-3 text-sm text-slate-700"><code>push(C)</code>, después <code>pop()</code> devuelve C.</p>
            </section>
            <section class="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <h4 class="font-bold text-emerald-950">Cola — FIFO</h4>
                <p class="mt-3 rounded bg-white p-3 text-center text-sm">Frente → [A] [B] [C] ← Final</p>
                <p class="mt-3 text-sm text-slate-700"><code>dequeue()</code> devuelve A, el que llegó primero.</p>
            </section>
        </div>
    `,
    videoId: "oOPY2ZltNfc",
    videoTitulo: "Pilas y colas Estructura de Datos — Aprendo poco a poco (aprox. 6 min)",
    ejercicioPregunta: "En una pila se ejecuta push(A), push(B), pop(). ¿Qué elemento sale?",
    opciones: ["A) A", "B) B", "C) Ninguno", "D) Ambos"],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "Correcto: pop retira el último elemento agregado, B.",
    retroalimentacionIncorrecta: "Recuerda el principio LIFO: el último que entra es el primero que sale.",
    quiz: [
        {
            pregunta: "¿Qué principio usa una cola común?",
            opciones: ["A) LIFO", "B) FIFO", "C) Acceso aleatorio", "D) Mayor prioridad siempre"],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: una cola FIFO atiende primero al elemento que llegó antes.",
            retroalimentacionIncorrecta: "FIFO significa primero en entrar, primero en salir."
        },
        {
            pregunta: "¿Cuál operación consulta la cima de una pila sin retirarla?",
            opciones: ["A) pop", "B) enqueue", "C) peek/top", "D) dequeue"],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "Correcto: peek/top consulta sin modificar.",
            retroalimentacionIncorrecta: "Busca la operación de consulta, no la de retiro."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Ordena una atención FIFO",
        instrucciones: "Organiza las operaciones de una cola para atender tres clientes en orden de llegada.",
        items: [
            { id: "atender-b", texto: "Atender a Beatriz." },
            { id: "atender-a", texto: "Atender a Ana." },
            { id: "atender-c", texto: "Atender a Carlos." },
            { id: "enqueue-c", texto: "Encolar a Carlos." },
            { id: "enqueue-b", texto: "Encolar a Beatriz." },
            { id: "enqueue-a", texto: "Encolar a Ana." }
        ],
        respuestaCorrecta: ["enqueue-a", "enqueue-b", "enqueue-c", "atender-a", "atender-b", "atender-c"]
    },
    actividadInteractiva: {
        instrucciones: "Escribe una secuencia de pila que deje el elemento X arriba de Y y permita retirarlo primero.",
        solucion: "Pila: push(Y); push(X); pop() devuelve X."
    },
    referencias: [
        { titulo: "GeeksforGeeks. Stack Data Structure.", url: "https://www.geeksforgeeks.org/dsa/stack-data-structure/" },
        { titulo: "GeeksforGeeks. Queue Data Structure.", url: "https://www.geeksforgeeks.org/dsa/queue-data-structure/" },
        { titulo: "Aprendo poco a poco. Pilas y colas Estructura de Datos (video en español, aprox. 6 min).", url: "https://www.youtube.com/watch?v=oOPY2ZltNfc" }
    ]
};
