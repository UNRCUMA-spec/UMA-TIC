export default {
    orden: 20.5,
    vista: 'redisenada',

    titulo: "Fundamentos de estructuras de datos y tipos abstractos",
    imagenPortada: "assets/images/portadas/portada-fundamentos-estructuras-datos.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Una necesidad de información se convierte en un tipo abstracto de datos y luego en una estructura implementada.",
    area: "Programación y desarrollo de software",
    duracion: "8 a 10 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual, video y laboratorio",
    tags: ["EstructurasDeDatos", "TiposAbstractos", "Programación", "Diseño"],
    explicacion: `Un programa no solo necesita guardar datos: también debe encontrarlos, modificarlos y relacionarlos de una forma que tenga sentido para el problema. Una <strong>estructura de datos</strong> es una manera concreta de organizar valores y las relaciones entre ellos para realizar esas operaciones. Elegirla bien vuelve más claro el programa y puede evitar trabajo innecesario.

<br><br><strong>Dato, operación y estructura:</strong> Imagina una aplicación de biblioteca. Sus datos pueden ser libros y personas; las operaciones, registrar un préstamo, devolverlo y consultar quién lo tiene. Una estructura de datos define cómo se representan esos elementos y qué operaciones se pueden ejecutar sobre ellos. No es lo mismo conservar una colección para recorrerla completa que responder muchas búsquedas por identificador.

<br><strong>Tipo abstracto de datos (TAD):</strong> Un TAD describe el comportamiento visible de una colección sin imponer cómo se guarda internamente. Por ejemplo, un TAD de cola define operaciones como agregar al final, consultar el primero y retirar el primero. Puede implementarse con un arreglo circular o con nodos enlazados; mientras respete el comportamiento prometido, ambas implementaciones sirven. <strong>El TAD es el contrato; la estructura concreta es la implementación.</strong>

<br><strong>Interfaz y representación:</strong> Quien usa una estructura debería depender de operaciones claras y no de detalles internos. Si un módulo ofrece <code>agregar</code>, <code>buscar</code> y <code>eliminar</code>, otro módulo puede utilizarlas sin saber si los datos están en un arreglo, en nodos o en una tabla hash. Esta separación permite cambiar la representación sin reescribir todo el programa, siempre que se conserve el contrato.

<br><strong>Operaciones que conviene identificar:</strong> Antes de elegir, anota qué necesita hacer el programa: acceder por posición, buscar por clave, insertar al inicio o al final, retirar en un orden específico, mantener jerarquías o recorrer conexiones. Incluye también restricciones de memoria, tamaño, orden y duplicados. Una estructura puede ser excelente para una operación y poco conveniente para otra.

<br><strong>Costos sin adelantarse a Big O:</strong> Cada operación consume recursos. En esta primera aproximación, distingue si una acción consulta un elemento directamente, recorre muchos elementos, desplaza parte de una secuencia o necesita memoria extra para enlaces. En la cápsula de complejidad formalizarás estas diferencias con notación asintótica.

<br><strong>Proceso de elección:</strong> Define primero el comportamiento que requiere el problema; identifica las operaciones frecuentes; compara las estructuras candidatas y sus costos; finalmente, prueba la elección con datos pequeños y casos límite, como una colección vacía, un solo elemento, valores repetidos o una clave inexistente. No elijas por popularidad: elige por los requisitos y explica el compromiso.`,
    ejemploResuelto: {
        titulo: "Diseña una colección de turnos",
        pasos: [
            "La regla del servicio dice que se atiende primero a quien llegó primero.",
            "El comportamiento requerido es agregar al final, consultar al frente y retirar al frente.",
            "Ese contrato corresponde a un TAD de cola; no obliga a escoger una implementación todavía.",
            "Compara una cola enlazada y una cola circular: ambas pueden cumplir el contrato si sus operaciones respetan FIFO y evitan desplazamientos innecesarios."
        ],
        codigo: `// Contrato conceptual; no define cómo se guardan los elementos.
interfaz Cola:
    encolar(elemento)
    consultarFrente()
    desencolar()
    estaVacia()`,
        resultado: "El programa depende de la regla FIFO y de las operaciones de la cola, no de si la implementación usa nodos o un arreglo circular."
    },
    ideasClave: [
        "Una estructura organiza datos y facilita operaciones concretas.",
        "Un TAD describe comportamiento; una implementación define cómo se representa.",
        "La elección depende de las operaciones, restricciones y costos del problema.",
        "Separar interfaz e implementación permite cambiar detalles internos con menos impacto."
    ],
    retoAplicacion: {
        pregunta: "Un sistema debe consultar con frecuencia un elemento mediante un identificador único y no necesita conservar el orden de llegada. ¿Qué requisito deberías priorizar al comparar estructuras?",
        respuesta: "Prioriza la búsqueda por clave y el comportamiento cuando se agregan o eliminan elementos. Compara opciones como una tabla hash y un arreglo, considerando sus costos, memoria y necesidad de orden; no elijas una cola solo porque el sistema contiene una colección."
    },
    descripcionRecurso: "Ruta de diseño desde la necesidad del programa hasta el contrato del TAD y la estructura que lo implementa.",
    recursoHtml: `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src="assets/images/portadas/portada-fundamentos-estructuras-datos.svg"
             alt="Diagrama de necesidad, operaciones, tipo abstracto de datos e implementación"
             class="w-full">
            <figcaption class="px-4 pb-4 text-sm text-slate-600">Primero se define qué debe hacer la colección; después se elige cómo representarla.</figcaption>
        </figure>
        <div class="grid gap-3 md:grid-cols-3">
            <section class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <h3 class="font-bold text-blue-950">1. Comportamiento</h3>
                <p class="mt-2 text-sm text-slate-700">¿Qué operaciones ofrece y qué resultado promete cada una?</p>
            </section>
            <section class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <h3 class="font-bold text-violet-950">2. Contrato del TAD</h3>
                <p class="mt-2 text-sm text-slate-700">Define nombres, entradas, resultados y reglas sin exponer la representación.</p>
            </section>
            <section class="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <h3 class="font-bold text-emerald-950">3. Implementación</h3>
                <p class="mt-2 text-sm text-slate-700">Compara arreglos, nodos, árboles o tablas según las operaciones frecuentes.</p>
            </section>
        </div>`,
    videoId: "Kcnp3e17Gq4",
    videoTitulo: "Fundamentos de Programación II: Tipos Abstractos de Datos — Raquel Martínez España, UCAM",
    ejercicioPregunta: "¿Qué diferencia un tipo abstracto de datos de una implementación concreta?",
    opciones: [
        "A) El TAD describe comportamiento; la implementación especifica cómo se representan y operan los datos.",
        "B) Un TAD solo puede contener números y una implementación solo textos.",
        "C) La implementación define las necesidades del usuario y el TAD guarda los archivos.",
        "D) No existe diferencia: ambos nombres significan el mismo código."
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "Correcto: el TAD establece el contrato observable; una implementación satisface ese contrato con una representación concreta.",
    retroalimentacionIncorrecta: "Piensa en la diferencia entre describir qué operaciones se ofrecen y explicar cómo se guardan los elementos.",
    quiz: [
        {
            pregunta: "Dos implementaciones almacenan una cola de manera distinta, pero ambas agregan al final y retiran al frente. ¿Qué pueden compartir?",
            opciones: [
                "A) El mismo contrato de TAD.",
                "B) La misma distribución física de memoria.",
                "C) El mismo código interno.",
                "D) El mismo costo exacto en toda operación."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: pueden compartir el comportamiento prometido aunque su representación y sus costos internos difieran.",
            retroalimentacionIncorrecta: "El contrato especifica comportamiento, no exige una representación idéntica."
        },
        {
            pregunta: "Antes de seleccionar una estructura para un catálogo, ¿qué conviene identificar primero?",
            opciones: [
                "A) Las operaciones frecuentes, las reglas y las restricciones del problema.",
                "B) El nombre de la estructura más popular.",
                "C) La cantidad de comentarios que tendrá el código.",
                "D) El color de la interfaz."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: los requisitos y operaciones dominantes guían la comparación de alternativas.",
            retroalimentacionIncorrecta: "La elección debe comenzar por lo que el programa necesita hacer con los datos."
        },
        {
            pregunta: "¿Qué ventaja ofrece separar una interfaz de su implementación?",
            opciones: [
                "A) Permite cambiar la representación con menos cambios en los módulos que usan el contrato.",
                "B) Elimina la necesidad de probar las operaciones.",
                "C) Garantiza que todas las estructuras tengan el mismo rendimiento.",
                "D) Convierte automáticamente cualquier colección en un árbol."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: los clientes pueden seguir usando el mismo contrato mientras cambia la representación interna.",
            retroalimentacionIncorrecta: "La separación reduce dependencias con detalles internos, pero no sustituye pruebas ni análisis de costos."
        }
    ],
    retoPractico: {
        tipo: "clasificar",
        titulo: "Del requisito a la operación",
        instrucciones: "Relaciona cada necesidad con la operación que deberías priorizar al comparar estructuras. La clasificación no obliga a una única implementación.",
        categorias: [
            { id: "indice", nombre: "Acceso por posición" },
            { id: "clave", nombre: "Búsqueda por clave" },
            { id: "orden", nombre: "Orden de procesamiento" }
        ],
        items: [
            { id: "indice-1", texto: "Obtener el elemento ubicado en la posición 40.", categoria: "indice" },
            { id: "clave-1", texto: "Encontrar la persona con un identificador único.", categoria: "clave" },
            { id: "orden-1", texto: "Atender primero la solicitud más antigua.", categoria: "orden" },
            { id: "clave-2", texto: "Comprobar si un código ya fue registrado.", categoria: "clave" }
        ]
    },
    actividadInteractiva: {
        instrucciones: "Diseña en papel el TAD de una colección para registrar tareas pendientes. Escribe cuatro operaciones y especifica qué debe pasar si la colección está vacía o si una tarea ya existe.",
        solucion: "Una respuesta posible define agregar(tarea), buscar(id), eliminar(id) y estaVacia(). El contrato debe aclarar si se permiten tareas con el mismo identificador y qué resultado produce buscar o eliminar cuando la tarea no existe."
    },
    referencias: [
        {
            titulo: "UCAM. Fundamentos de Programación II: Tipos Abstractos de Datos (video en español).",
            url: "https://www.youtube.com/watch?v=Kcnp3e17Gq4"
        },
        {
            titulo: "NIST Dictionary of Algorithms and Data Structures. Abstract data type.",
            url: "https://xlinux.nist.gov/dads/HTML/abstractDataType.html"
        }
    ]
};
