export default {
    orden: 20.6,
    vista: 'redisenada',

    titulo: "Complejidad algorítmica aplicada a estructuras de datos",
    imagenPortada: "assets/images/portadas/portada-complejidad-estructuras-datos.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Curvas de crecimiento de tiempo constante, logarítmico, lineal y cuadrático.",
    area: "Programación y desarrollo de software",
    duracion: "9 a 12 minutos",
    nivel: "Inicial a intermedio",
    formato: "Lectura breve con apoyo visual, video y laboratorio",
    tags: ["EstructurasDeDatos", "Complejidad", "BigO", "Algoritmos", "Rendimiento"],
    explicacion: `La complejidad algorítmica describe cómo cambian los recursos que necesita un procedimiento cuando aumenta el tamaño de la entrada. Ayuda a comparar estrategias sin depender de una computadora específica ni de medir una sola ejecución. En estructuras de datos, permite anticipar el costo de buscar, insertar, consultar o eliminar elementos.

<br><br><strong>Define el tamaño de entrada:</strong> La variable <code>n</code> suele representar cuántos elementos se procesan. Si un catálogo tiene mil registros, una búsqueda lineal puede revisar hasta mil; una búsqueda binaria sobre datos ordenados reduce el intervalo en cada paso. Identifica también otras dimensiones cuando importan, por ejemplo, vértices y aristas de un grafo.

<br><strong>Notación O grande:</strong> <code>O(...)</code> expresa una cota asintótica del crecimiento, normalmente enfocada en el comportamiento para entradas grandes. Se omiten constantes y términos de menor orden: <code>3n + 10</code> crece linealmente y se resume como <code>O(n)</code>; <code>n² + 4n</code> se resume como <code>O(n²)</code>. No significa que una operación tarde exactamente esa cantidad de segundos.

<br><strong>Órdenes frecuentes:</strong> <code>O(1)</code> mantiene un número acotado de pasos, como consultar un elemento en el tope de una pila. <code>O(log n)</code> reduce repetidamente el problema, como una búsqueda binaria válida sobre datos ordenados. <code>O(n)</code> puede revisar todos los elementos. <code>O(n log n)</code> aparece en ordenamientos eficientes comunes, mientras <code>O(n²)</code> puede surgir al comparar cada elemento con muchos otros.

<br><strong>Peor, promedio y mejor caso:</strong> Una operación puede costar distinto según los datos. Buscar una clave en una lista sin orden puede encontrarla pronto, pero en el peor caso recorre toda la lista. Una tabla hash suele ofrecer búsqueda promedio <code>O(1)</code>, pero colisiones adversas pueden empeorar el caso. Especifica qué caso describe la complejidad y bajo qué supuestos.

<br><strong>Tiempo y espacio:</strong> El tiempo cuenta el crecimiento del trabajo; el espacio analiza memoria adicional. Una tabla hash puede acelerar consultas a cambio de mantener almacenamiento auxiliar. Un algoritmo puede ahorrar memoria y recorrer más elementos o reservar espacio para responder más rápido. Compara ambos recursos cuando el contexto lo requiera.

<br><strong>Relaciona el costo con la estructura:</strong> El acceso por índice en un arreglo suele ser <code>O(1)</code>; recorrer una lista enlazada para ubicar una posición es <code>O(n)</code>; insertar y retirar en el tope de una pila suelen ser <code>O(1)</code>; insertar en un heap binario es <code>O(log n)</code>. Son costos de operaciones bajo implementaciones típicas, no etiquetas universales para toda operación.

<br><strong>Amortizado no es promedio:</strong> En un arreglo dinámico, ampliar capacidad puede copiar muchos elementos en una inserción concreta. Si la capacidad crece geométricamente, el costo de esas ampliaciones se distribuye entre una secuencia larga de inserciones y <code>push</code> resulta <code>O(1)</code> amortizado. Este análisis no es lo mismo que elegir al azar una entrada promedio.

<br><strong>Cómo analizar:</strong> Cuenta las operaciones dominantes, expresa su cantidad en función de <code>n</code>, simplifica el término de mayor crecimiento y declara los supuestos. Después verifica la conclusión con casos pequeños y grandes. Una complejidad menor suele escalar mejor, pero constantes, memoria, orden de datos y simplicidad también influyen en la elección.`,
    ejemploResuelto: {
        titulo: "Compara dos búsquedas de un identificador",
        pasos: [
            "La búsqueda lineal revisa registros uno por uno y puede inspeccionar n elementos.",
            "Si el arreglo está ordenado, la búsqueda binaria descarta aproximadamente la mitad en cada comparación.",
            "La primera estrategia crece como O(n); la segunda, como O(log n), bajo el requisito de orden.",
            "La estructura o preparación adicional para ordenar también tiene un costo que debe considerarse."
        ],
        codigo: `// Búsqueda lineal: hasta n comparaciones.
for (const registro of registros) {
    if (registro.id === buscado) return registro;
}

// Búsqueda binaria: requiere registros ordenados por id.
// En cada paso conserva solo una mitad del intervalo.`,
        resultado: "La búsqueda binaria reduce las comparaciones de forma importante para entradas grandes, pero no es correcta si los datos no cumplen su precondición de orden."
    },
    ideasClave: [
        "La complejidad describe crecimiento respecto al tamaño de la entrada, no segundos exactos.",
        "Declara si analizas tiempo o espacio y si el caso es mejor, promedio, peor o amortizado.",
        "Una misma estructura puede tener costos distintos para operaciones diferentes.",
        "Las conclusiones dependen de supuestos como orden, distribución de claves y capacidad."
    ],
    retoAplicacion: {
        pregunta: "Una búsqueda binaria se ejecuta sobre registros sin ordenar. Aunque su costo teórico sea O(log n), ¿por qué no resuelve correctamente la búsqueda?",
        respuesta: "La búsqueda binaria depende de que el intervalo esté ordenado para descartar una mitad con seguridad. Si no se cumple ese requisito, puede eliminar la mitad que contiene la clave; primero habría que ordenar o elegir una estrategia compatible."
    },
    descripcionRecurso: "Comparación de órdenes de crecimiento y tabla de costos típicos para operaciones comunes.",
    recursoHtml: `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src="assets/images/portadas/portada-complejidad-estructuras-datos.svg"
             alt="Curvas de crecimiento de O(1), O(log n), O(n) y O(n al cuadrado)"
             class="w-full">
            <figcaption class="px-4 pb-4 text-sm text-slate-600">La notación compara crecimiento al aumentar n; no representa segundos exactos.</figcaption>
        </figure>
        <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table class="w-full min-w-[34rem] text-left text-sm">
                <thead class="bg-slate-100 text-slate-800">
                    <tr><th class="p-3">Operación típica</th><th class="p-3">Costo usual</th><th class="p-3">Condición importante</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-200 text-slate-700">
                    <tr><td class="p-3">Leer arreglo por índice</td><td class="p-3"><code>O(1)</code></td><td class="p-3">Acceso mediante índice válido.</td></tr>
                    <tr><td class="p-3">Buscar en lista sin ordenar</td><td class="p-3"><code>O(n)</code></td><td class="p-3">Puede revisar todos los elementos.</td></tr>
                    <tr><td class="p-3">Consultar el tope de una pila</td><td class="p-3"><code>O(1)</code></td><td class="p-3">La pila no está vacía.</td></tr>
                    <tr><td class="p-3">Insertar en heap binario</td><td class="p-3"><code>O(log n)</code></td><td class="p-3">Se restaura la propiedad del heap.</td></tr>
                </tbody>
            </table>
        </div>`,
    videoId: "UPDjjuz1Hkw",
    videoTitulo: "Complejidad algorítmica sin llorar: Notación Big O — BitBoss",
    ejercicioPregunta: "Un algoritmo recorre una vez todos los elementos de una colección de tamaño n. ¿Cuál es su orden de crecimiento?",
    opciones: [
        "A) O(1)",
        "B) O(log n)",
        "C) O(n)",
        "D) O(n²)"
    ],
    respuestaCorrecta: 2,
    retroalimentacionCorrecta: "Correcto: una pasada proporcional al número de elementos tiene crecimiento lineal, O(n).",
    retroalimentacionIncorrecta: "Si el trabajo puede aumentar en proporción a cada elemento, el crecimiento es lineal.",
    quiz: [
        {
            pregunta: "¿Qué comunica O(log n) en un análisis de búsqueda binaria?",
            opciones: [
                "A) Que el programa tarda exactamente log n segundos.",
                "B) Que el número de pasos crece logarítmicamente si se cumple el requisito de datos ordenados.",
                "C) Que no se compara ningún dato.",
                "D) Que siempre se usa memoria O(n²)."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: O(log n) resume el crecimiento de pasos y la búsqueda binaria requiere datos ordenados.",
            retroalimentacionIncorrecta: "La notación describe crecimiento, y el algoritmo necesita una precondición sobre el orden."
        },
        {
            pregunta: "Una tabla hash tiene búsqueda promedio O(1). ¿Qué advertencia es más precisa?",
            opciones: [
                "A) El resultado depende de supuestos sobre distribución y colisiones; el peor caso puede ser distinto.",
                "B) Toda búsqueda siempre tarda exactamente una instrucción.",
                "C) La tabla conserva necesariamente las claves ordenadas.",
                "D) El análisis de espacio deja de ser relevante."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: los costos promedio se apoyan en condiciones de distribución y no garantizan el mismo peor caso.",
            retroalimentacionIncorrecta: "Considera las colisiones y diferencia el caso promedio del peor caso."
        },
        {
            pregunta: "¿Qué significa costo amortizado O(1) en inserciones de un arreglo dinámico?",
            opciones: [
                "A) Cada inserción individual cuesta exactamente lo mismo.",
                "B) Al distribuir costos ocasionales de ampliación en una secuencia de operaciones, el costo por operación queda acotado en promedio amortizado.",
                "C) El arreglo nunca reserva memoria adicional.",
                "D) El costo se calcula eligiendo al azar una entrada."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: unas inserciones pueden copiar elementos, pero el costo acumulado por una secuencia se distribuye.",
            retroalimentacionIncorrecta: "Amortizado analiza una secuencia de operaciones, no el costo idéntico de cada inserción."
        }
    ],
    retoPractico: {
        tipo: "clasificar",
        titulo: "Relaciona operación y crecimiento",
        instrucciones: "Asocia cada trabajo con su crecimiento aproximado cuando n aumenta.",
        categorias: [
            { id: "constante", nombre: "O(1)" },
            { id: "logaritmico", nombre: "O(log n)" },
            { id: "lineal", nombre: "O(n)" },
            { id: "cuadratico", nombre: "O(n²)" }
        ],
        items: [
            { id: "tope", texto: "Consultar el tope de una pila.", categoria: "constante" },
            { id: "mitades", texto: "Reducir a la mitad el intervalo de búsqueda en cada paso.", categoria: "logaritmico" },
            { id: "recorrer", texto: "Revisar cada elemento una vez.", categoria: "lineal" },
            { id: "pares", texto: "Comparar cada elemento con todos los demás mediante dos ciclos anidados.", categoria: "cuadratico" }
        ]
    },
    actividadInteractiva: {
        instrucciones: "Para una colección de 1,000 registros, estima cuántos elementos podría inspeccionar una búsqueda lineal y cuántos pasos requiere una búsqueda binaria aproximada. Explica qué condición adicional necesita la segunda.",
        solucion: "La búsqueda lineal puede inspeccionar hasta 1,000 elementos. La búsqueda binaria requiere alrededor de log2(1,000), unas 10 comparaciones, y necesita que los registros estén ordenados por la clave consultada."
    },
    referencias: [
        {
            titulo: "BitBoss. Complejidad algorítmica sin llorar: Notación Big O (video en español).",
            url: "https://www.youtube.com/watch?v=UPDjjuz1Hkw"
        },
        {
            titulo: "GeeksforGeeks. Analysis of Algorithms.",
            url: "https://www.geeksforgeeks.org/dsa/analysis-of-algorithms/"
        }
    ]
};
