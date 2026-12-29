export default {
    orden: 21,
    vista: 'redisenada',
    titulo: "Arreglos y listas: almacenar datos en secuencia",
    imagenPortada: "assets/images/portadas/portada-estructuras-arreglos-listas.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Comparación entre un arreglo con posiciones consecutivas y una lista enlazada formada por nodos.",
    area: "Programación y desarrollo de software",
    duracion: "8 a 12 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual, video y laboratorio",
    tags: ["EstructurasDeDatos", "Arreglos", "Listas", "Complejidad", "Programación"],
    explicacion: `Un arreglo es una colección secuencial cuyos elementos se ubican en posiciones calculables mediante índices. En muchos lenguajes, los arreglos están almacenados en posiciones contiguas de memoria; esa continuidad permite encontrar un elemento por su índice con un cálculo directo. Una lista enlazada representa la secuencia con nodos separados que contienen un valor y una referencia al siguiente nodo.

<br><br><strong>Acceso por índice:</strong> Si un arreglo comienza en una dirección base y cada elemento ocupa un tamaño conocido, el elemento del índice <code>i</code> puede localizarse directamente. Por eso el acceso por posición suele describirse como constante en el arreglo: no depende de recorrer los elementos anteriores. Consultar el mismo índice en una lista enlazada sí puede exigir recorrer nodos desde el inicio.

<br><strong>Inserciones y borrados:</strong> En un arreglo, insertar o quitar una posición interna puede requerir mover varios elementos para conservar la secuencia. Al final, si existe capacidad disponible, la operación puede ser rápida; si el arreglo dinámico necesita redimensionarse, ocasionalmente se copian todos los elementos. En una lista enlazada, insertar o quitar después de tener una referencia a la posición adecuada puede ser constante, pero localizar esa posición puede tomar tiempo.

<br><strong>Arreglos dinámicos:</strong> Lenguajes como JavaScript pueden presentar una abstracción de lista con arreglos dinámicos. Operaciones como <code>push</code> suelen tener costo amortizado constante al final, aunque dependen de la implementación y de posibles reallocaciones. No conviene inferir costos iguales para todas las operaciones ni asumir que “dinámico” significa sin costos.

<br><strong>Listas enlazadas:</strong> Cada nodo necesita memoria adicional para sus enlaces. También pierden el acceso directo por índice y pueden tener peor localidad de caché que un arreglo. Sus ventajas aparecen en inserciones/borrados conocidos y en situaciones donde evitar mover grandes bloques es importante. Una lista enlazada doble mantiene enlaces hacia adelante y atrás.

<br><strong>Complejidad amortizada:</strong> Si una tabla dinámica duplica su capacidad cuando se llena, muchas operaciones finales son rápidas y unas pocas copian todos los elementos. Al distribuir el costo de esas copias entre muchas operaciones, el costo total por operación puede ser constante amortizado. Amortizado no significa el costo de cada operación individual.`,
    ejemploResuelto: {
        titulo: "Elegir arreglo o lista según la operación dominante",
        pasos: [
            "Para leer la posición i muchas veces, un arreglo o arreglo dinámico ofrece acceso directo.",
            "Para recorrer todos los datos en secuencia, ambos pueden funcionar, aunque los arreglos suelen aprovechar mejor la caché.",
            "Para insertar al inicio muchas veces, una lista enlazada puede evitar desplazar elementos; si se necesita acceso por índice frecuente, puede ser desfavorable.",
            "Si se inserta o elimina al final y se conocen los índices, una estructura dinámica o arreglo puede ser adecuada."
        ],
        codigo: "const datos = [8, 3, 5];\nconsole.log(datos[1]); // lectura por índice\ndatos.push(9);         // inserción al final",
        resultado: "La lectura por índice muestra 3. push agrega 9 al final. Insertar o borrar en el centro puede desplazar otros elementos."
    },
    ideasClave: [
        "Un arreglo ofrece acceso directo por índice y ocupa posiciones contiguas en implementaciones tradicionales.",
        "Insertar o eliminar en el interior de un arreglo puede desplazar elementos.",
        "Una lista enlazada separa nodos mediante referencias y localiza posiciones recorriéndolas.",
        "La estructura adecuada depende de lecturas, inserciones, borrados y memoria."
    ],
    retoAplicacion: {
        pregunta: "Una aplicación necesita leer el producto de posición 1000 miles de veces y también insertar un producto nuevo al final. ¿Qué estructura de secuencia se ajusta mejor?",
        respuesta: "Un arreglo o arreglo dinámico es una elección razonable: el índice permite acceso directo y las inserciones al final suelen ser eficientes; si se llenara la tabla dinámica, puede haber una reallocación ocasional."
    },
    descripcionRecurso: "Comparación visual de índices de arreglo y nodos enlazados.",
    recursoHtml: `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img src="assets/images/portadas/portada-estructuras-arreglos-listas.svg"
             alt="Ilustración de un arreglo con índices consecutivos y una lista enlazada"
             class="w-full">
            <figcaption class="px-4 pb-4 text-sm text-slate-600">Los arreglos permiten direccionar por índice; las listas enlazadas conectan nodos mediante referencias.</figcaption>
        </figure>
        <div class="grid gap-4 md:grid-cols-2">
            <section class="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
                <h4 class="font-bold text-indigo-950">Arreglo</h4>
                <div class="mt-3 grid grid-cols-4 gap-2 text-center text-sm">
                    <div class="rounded bg-white p-2">[0]<br><strong>8</strong></div>
                    <div class="rounded bg-white p-2">[1]<br><strong>3</strong></div>
                    <div class="rounded bg-white p-2">[2]<br><strong>5</strong></div>
                    <div class="rounded bg-white p-2">[3]<br><strong>9</strong></div>
                </div>
                <p class="mt-3 text-sm text-slate-700">Índices consecutivos permiten calcular la posición de un elemento.</p>
            </section>
            <section class="rounded-xl border border-sky-200 bg-sky-50 p-4">
                <h4 class="font-bold text-sky-950">Lista enlazada</h4>
                <p class="mt-3 rounded bg-white p-3 text-center text-sm">[8 | →] → [3 | →] → [5 | ∅]</p>
                <p class="mt-3 text-sm text-slate-700">Para llegar a un nodo puede ser necesario seguir enlaces desde la cabeza.</p>
            </section>
        </div>
    `,
    videoId: "gdcIFj6fR5Q",
    videoTitulo: "Arrays vs Listas en Java | ArrayList y LinkedList — Cegrisaes (aprox. 8 min)",
    ejercicioPregunta: "¿Por qué un arreglo suele ofrecer acceso rápido a la posición i?",
    opciones: [
        "A) Porque siempre recorre todos los elementos.",
        "B) Porque puede calcular la posición a partir de una base y el tamaño de los elementos.",
        "C) Porque no tiene índices.",
        "D) Porque garantiza inserciones constantes en cualquier posición."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "Correcto: el direccionamiento por índice permite calcular la posición.",
    retroalimentacionIncorrecta: "Piensa en cómo se determina la dirección de un elemento a partir de la base, el índice y el tamaño.",
    quiz: [
        {
            pregunta: "En una lista enlazada simple, ¿qué suele faltar para acceder directamente al nodo i?",
            opciones: ["A) Un enlace o referencia directa desde el nodo inicial.", "B) Un recorrido desde la cabeza.", "C) Una capacidad fija.", "D) Índices negativos."],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: normalmente hay que seguir enlaces desde la cabeza.",
            retroalimentacionIncorrecta: "Una lista enlazada no calcula normalmente la posición física de un índice."
        },
        {
            pregunta: "Insertar en el centro de un arreglo puede ser...",
            opciones: ["A) Siempre constante.", "B) Más rápido que leer cualquier índice.", "C) Costoso porque pueden necesitarse desplazamientos.", "D) Imposible."],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "Correcto: los elementos posteriores pueden tener que desplazarse.",
            retroalimentacionIncorrecta: "Recuerda que el arreglo debe conservar la secuencia de índices."
        },
        {
            pregunta: "¿Qué significa que push en un arreglo dinámico sea amortizado constante?",
            opciones: ["A) Que cada push tarda exactamente lo mismo.", "B) Que el costo promedio distribuido puede ser constante aunque algunas inserciones reubiquen toda la tabla.", "C) Que nunca se copian elementos.", "D) Que no existe límite de memoria."],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: algunas expansiones son costosas, pero se amortizan entre muchas operaciones.",
            retroalimentacionIncorrecta: "Amortizado considera el costo promedio del conjunto de operaciones."
        }
    ],
    retoPractico: {
        tipo: "clasificar",
        titulo: "¿Arreglo o lista enlazada?",
        instrucciones: "Clasifica cada característica según la estructura que la representa mejor. Algunas características pueden depender del lenguaje o implementación.",
        categorias: [
            { id: "arreglo", nombre: "Arreglo / arreglo dinámico" },
            { id: "lista", nombre: "Lista enlazada" }
        ],
        items: [
            { id: "indice", texto: "Acceso directo por índice", categoria: "arreglo" },
            { id: "contigua", texto: "Elementos contiguos en implementaciones tradicionales", categoria: "arreglo" },
            { id: "nodos", texto: "Nodos con referencias", categoria: "lista" },
            { id: "insertar-con-posicion", texto: "Inserción O(1) cuando ya se conoce un nodo y su posición previa", categoria: "lista" },
            { id: "desplazar", texto: "Inserción interna puede desplazar elementos posteriores", categoria: "arreglo" }
        ]
    },
    actividadInteractiva: {
        instrucciones: "Escribe una operación JavaScript que lea el segundo elemento de [4, 7, 2] y otra que agregue 9 al final.",
        solucion: "const datos = [4, 7, 2];\nconsole.log(datos[1]);\ndatos.push(9);"
    },
    referencias: [
        { titulo: "Cormen, Leiserson, Rivest & Stein. Introduction to Algorithms.", url: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/" },
        { titulo: "MDN Web Docs. Array.", url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array" },
        { titulo: "Cegrisaes. Arrays vs Listas en Java | ArrayList y LinkedList (video en español, aprox. 8 min).", url: "https://www.youtube.com/watch?v=gdcIFj6fR5Q" },
        { titulo: "Arnau Gómez. LISTAS ENLAZADAS: explicación con DIBUJOS (video complementario en español, aprox. 10 min).", url: "https://www.youtube.com/watch?v=XLAlSZCBRIQ" }
    ]
};
