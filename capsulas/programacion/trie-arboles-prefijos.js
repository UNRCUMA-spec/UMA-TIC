export default {
    orden: 25,
    vista: 'redisenada',

    titulo: "Tries: árboles de prefijos para buscar palabras",
    imagenPortada: "assets/images/portadas/portada-trie-arboles-prefijos.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Trie con las palabras sol, sopa y suma; las rutas compartidas almacenan prefijos comunes.",
    area: "Programación y desarrollo de software",
    duracion: "9 a 12 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual, video y laboratorio",
    tags: ["EstructurasDeDatos", "Trie", "Árboles", "Prefijos", "Búsqueda"],
    explicacion: `Un <strong>trie</strong> (se pronuncia comúnmente “tri”) es un árbol especializado para guardar cadenas de texto por sus prefijos. Cada arista representa un símbolo y una ruta desde la raíz representa una secuencia. Las palabras que comparten comienzo reutilizan los mismos nodos iniciales, por lo que la estructura resulta útil para diccionarios, sugerencias de escritura y búsqueda por prefijo.

<br><br><strong>Rutas y palabras completas:</strong> Insertar “sol” crea o reutiliza los nodos <code>s → o → l</code>. Insertar después “sopa” reutiliza <code>s → o</code> y continúa con <code>p → a</code>. Un indicador de terminal marca que una ruta completa corresponde a una palabra; sin él, que exista el prefijo “so” no significa que “so” esté registrado como palabra.

<br><strong>Buscar una palabra:</strong> Se recorren sus caracteres desde la raíz. Si falta un enlace, la palabra no existe. Si la ruta termina, se revisa el indicador terminal: una ruta puede ser prefijo de otra sin representar por sí misma una palabra guardada. Por eso las búsquedas exactas y las consultas de prefijo devuelven resultados diferentes.

<br><strong>Consultar sugerencias:</strong> Para una entrada como “so”, se sigue esa ruta y luego se recopilan palabras terminales del subárbol. La búsqueda de ruta depende de la longitud <code>L</code> del texto consultado; enumerar resultados también cuesta recorrer y producir esos resultados. Un autocompletado puede limitar la cantidad de sugerencias para no generar una lista enorme.

<br><strong>Complejidad y espacio:</strong> Insertar, buscar una palabra o localizar un prefijo suele requerir <code>O(L)</code> pasos, si las transiciones por carácter se consultan eficientemente. El costo depende de L, no de comparar cada palabra completa con todas las demás. A cambio, un trie puede usar muchos nodos y referencias; si las palabras no comparten prefijos, puede consumir más memoria que una lista compacta.

<br><strong>Representación de hijos:</strong> Cada nodo puede guardar sus hijos en un arreglo, mapa hash u otra estructura. Un arreglo de tamaño alfabeto ofrece acceso directo pero reserva espacio; un mapa guarda solo transiciones presentes, con costos que dependen de su implementación. La elección afecta memoria, velocidad y soporte para alfabetos grandes.

<br><strong>Normalización del texto:</strong> Decide si “Casa” y “casa” son iguales, cómo tratar acentos, espacios y signos, y aplica la misma política al insertar y buscar. En JavaScript, la normalización Unicode con <code>normalize</code> puede ayudar a representar formas equivalentes, pero no decide por sí sola reglas lingüísticas como ignorar mayúsculas.

<br><strong>Trie frente a otras opciones:</strong> Una tabla hash puede ser adecuada para buscar palabras completas, pero no organiza naturalmente todos sus prefijos. Un árbol de búsqueda ordena claves según comparaciones; un trie descompone cadenas carácter por carácter. Variantes comprimidas como radix trees agrupan cadenas de un solo camino para reducir nodos, a costa de una implementación más compleja.`,
    ejemploResuelto: {
        titulo: "Construye sugerencias para el prefijo “so”",
        pasos: [
            "Inserta “sol” y marca terminal el nodo final de la ruta s-o-l.",
            "Inserta “sopa”, reutiliza s-o y agrega p-a; marca el final de “sopa”.",
            "Busca el prefijo s-o desde la raíz.",
            "Recorre sus descendientes terminales y reúne las palabras que continúan desde esa ruta."
        ],
        codigo: `class Nodo {
    constructor() {
        this.hijos = new Map();
        this.esPalabra = false;
    }
}

// En el nodo de "so" se pueden explorar
// las ramas que completan "sol" y "sopa".`,
        resultado: "El prefijo “so” produce “sol” y “sopa”. La ruta compartida se almacena una vez y el marcador terminal distingue palabras completas."
    },
    ideasClave: [
        "Un trie representa cadenas mediante rutas y comparte prefijos.",
        "Un marcador terminal distingue una palabra completa de un prefijo intermedio.",
        "Buscar una ruta depende de la longitud de la cadena; generar sugerencias incluye recorrer resultados.",
        "El ahorro en consultas por prefijo puede implicar más nodos y consumo de memoria."
    ],
    retoAplicacion: {
        pregunta: "En un trie están registradas “casa” y “casado”, pero no “cas”. ¿Qué debe responder una búsqueda exacta de “cas” y qué podría responder una búsqueda de prefijo?",
        respuesta: "La búsqueda exacta debe indicar que “cas” no es una palabra guardada porque su nodo no está marcado como terminal. La búsqueda de prefijo puede indicar que existen palabras que comienzan con “cas”, como “casa” y “casado”."
    },
    descripcionRecurso: "Trie de tres palabras: las ramas s-o se comparten para “sol” y “sopa”, y la palabra “suma” inicia una rama distinta.",
    recursoHtml: `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src="assets/images/portadas/portada-trie-arboles-prefijos.svg"
             alt="Árbol trie con ramas compartidas para sol, sopa y suma"
             class="w-full">
            <figcaption class="px-4 pb-4 text-sm text-slate-600">Los nodos terminales indican palabras completas; los nodos intermedios pueden representar solo prefijos.</figcaption>
        </figure>
        <div class="grid gap-3 md:grid-cols-2">
            <section class="rounded-xl border border-cyan-200 bg-cyan-50 p-4">
                <h3 class="font-bold text-cyan-950">Búsqueda exacta</h3>
                <p class="mt-2 text-sm text-slate-700">Sigue todos los caracteres y comprueba que el último nodo esté marcado como palabra.</p>
            </section>
            <section class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <h3 class="font-bold text-violet-950">Búsqueda por prefijo</h3>
                <p class="mt-2 text-sm text-slate-700">Encuentra el nodo del prefijo y explora sus descendientes para obtener sugerencias.</p>
            </section>
        </div>
        <p class="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"><strong>Verifica la ruta:</strong> que exista el prefijo “cas” no confirma que la palabra “cas” haya sido insertada.</p>`,
    videoId: "rQi8ouZxQM8",
    videoTitulo: "Trie: algoritmos y estructuras de datos — Carlos Sandoval",
    ejercicioPregunta: "¿Qué permite distinguir en un trie que una ruta sea una palabra completa y no solo el prefijo de otra?",
    opciones: [
        "A) Un indicador de terminal en el nodo que cierra la palabra.",
        "B) El número de hijos del nodo raíz.",
        "C) Que cada carácter se guarde en una tabla SQL.",
        "D) Que el trie mantenga todas las palabras en un arreglo ordenado."
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "Correcto: el indicador terminal registra que la ruta completa corresponde a una palabra.",
    retroalimentacionIncorrecta: "La existencia de una ruta no basta; busca la marca que señala el final de una palabra insertada.",
    quiz: [
        {
            pregunta: "¿Por qué “sol” y “sopa” pueden compartir nodos iniciales en un trie?",
            opciones: [
                "A) Porque comparten el prefijo “so”.",
                "B) Porque tienen la misma longitud.",
                "C) Porque todo trie almacena una sola palabra.",
                "D) Porque las palabras se ordenan por prioridad."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: las rutas del prefijo “so” se reutilizan antes de que las palabras se separen.",
            retroalimentacionIncorrecta: "Un trie comparte nodos que representan los mismos caracteres iniciales."
        },
        {
            pregunta: "¿Qué diferencia una búsqueda exacta de una búsqueda por prefijo?",
            opciones: [
                "A) La búsqueda exacta verifica el marcador terminal; la de prefijo puede continuar por descendientes.",
                "B) La búsqueda exacta siempre recorre todo el árbol.",
                "C) La búsqueda por prefijo ignora la cadena solicitada.",
                "D) Ambas deben devolver el mismo resultado."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: la marca terminal determina si el recorrido completo es una palabra; desde un prefijo se pueden listar continuaciones.",
            retroalimentacionIncorrecta: "Considera la diferencia entre que exista una ruta y que la ruta termine una palabra insertada."
        },
        {
            pregunta: "¿Qué factor determina principalmente el tiempo de recorrer una ruta en un trie?",
            opciones: [
                "A) La longitud L de la cadena consultada, además del costo de consultar transiciones.",
                "B) El número de palabras multiplicado siempre por sí mismo.",
                "C) La fecha de inserción de cada palabra.",
                "D) El número de hojas de un grafo no relacionado."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: recorrer una ruta examina los caracteres de la cadena y consulta su transición en cada nivel.",
            retroalimentacionIncorrecta: "Cuenta cuántos caracteres se procesan y considera cómo se representan los hijos."
        }
    ],
    retoPractico: {
        tipo: "clasificar",
        titulo: "¿Palabra o prefijo?",
        instrucciones: "Supón que el trie contiene las palabras “sol”, “sopa” y “suma”. Clasifica cada consulta.",
        categorias: [
            { id: "exacta", nombre: "Palabra completa registrada" },
            { id: "prefijo", nombre: "Prefijo de una o más palabras" },
            { id: "ausente", nombre: "No aparece como ruta" }
        ],
        items: [
            { id: "sol", texto: "sol", categoria: "exacta" },
            { id: "so", texto: "so", categoria: "prefijo" },
            { id: "sum", texto: "sum", categoria: "prefijo" },
            { id: "sal", texto: "sal", categoria: "ausente" }
        ]
    },
    actividadInteractiva: {
        instrucciones: "Dibuja un trie que almacene “pan”, “pato” y “pala”. Señala qué nodos son terminales y enumera las sugerencias del prefijo “pa”.",
        solucion: "Las tres palabras comparten el nodo inicial p y continúan por a. Desde “pa” salen ramas n, t-o y l-a; los nodos finales de pan, pato y pala se marcan como terminales. Las tres palabras son sugerencias para el prefijo “pa”."
    },
    referencias: [
        {
            titulo: "Carlos Sandoval. Trie: algoritmos y estructuras de datos (video en español).",
            url: "https://www.youtube.com/watch?v=rQi8ouZxQM8"
        },
        {
            titulo: "GeeksforGeeks. Trie: insert and search.",
            url: "https://www.geeksforgeeks.org/dsa/trie-insert-and-search/"
        }
    ]
};
