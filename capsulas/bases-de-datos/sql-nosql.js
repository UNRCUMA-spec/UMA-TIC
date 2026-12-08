export default {
    orden: 27,
    vista: 'redisenada',

    id: 14,
    titulo: "Bases de Datos SQL vs. NoSQL: Criterios de Selección",
    imagenPortada: "assets/images/portadas/portada-sql-nosql.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Comparación de una tabla relacional SQL y un documento NoSQL para elegir según las necesidades de los datos.",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["NoSQL", "SQL", "MongoDB", "ArquitecturaSoftware", "Escalabilidad"],
    explicacion: `SQL y NoSQL describen familias de modelos y motores para organizar y consultar datos. NoSQL significa “Not Only SQL” y no quiere decir que la base carezca de consultas o estructura. La decisión debe partir de los datos, las operaciones y las garantías que necesita la aplicación; no existe una opción que sea la mejor para todos los proyectos.

<br><br><strong>Modelo relacional (SQL):</strong> Los datos se organizan en tablas con columnas definidas, llaves y relaciones explícitas. Las restricciones pueden impedir, por ejemplo, un pedido que apunte a un cliente inexistente. Este modelo suele ser conveniente para información estructurada y consultas que relacionan entidades, como clientes, pedidos, productos e inventario.

<br><strong>Modelos NoSQL:</strong> NoSQL incluye más de un diseño: documentos (MongoDB almacena documentos BSON, similares a JSON), clave-valor (Redis), familias de columnas y grafos. En una base documental puede ser práctico guardar productos con atributos distintos —talla para ropa, capacidad para un disco— sin forzar las mismas columnas a todos. “Esquema flexible” no significa “sin reglas”: la aplicación o el motor pueden validar campos y tipos, y las consultas siguen siendo posibles.

<br><strong>Escalabilidad:</strong> Escalar verticalmente es aumentar CPU, memoria o almacenamiento de un servidor; escalar horizontalmente es repartir datos o carga entre varios servidores. Varias soluciones NoSQL están diseñadas para distribuir carga con facilidad, pero la escalabilidad horizontal no es exclusiva de NoSQL: algunos sistemas SQL también la ofrecen. La dificultad y las garantías dependen del motor, la arquitectura y la operación.

<br><strong>Transacciones y consistencia:</strong> ACID describe propiedades transaccionales: Atomicidad (todo o nada), Consistencia (se conservan las reglas), Aislamiento (las operaciones concurrentes no se interfieren indebidamente) y Durabilidad (los cambios confirmados persisten). Muchos motores relacionales las ofrecen, y algunos NoSQL también cuentan con transacciones; hay que verificar el alcance y las garantías concretas del producto.

<br><strong>Cómo elegir:</strong> Para transferencias bancarias, relaciones entre pedidos y clientes, o restricciones de integridad, una base SQL suele ser una opción natural. Para documentos con campos variables o cargas distribuidas, una base NoSQL documental puede ajustarse mejor. Compara consultas reales, consistencia requerida, volumen, costos de operación y experiencia del equipo antes de decidir; también es posible combinar modelos, aunque aumenta la complejidad.`,
    ejemploResuelto: {
        titulo: "Elige un modelo para dos necesidades distintas",
        pasos: [
            "Para transferencias bancarias, identifica la necesidad de actualizar saldos de forma consistente y mantener referencias válidas entre cuentas y movimientos.",
            "Para un catálogo de productos, observa que ropa, libros y dispositivos pueden tener atributos diferentes y que el equipo necesita evolucionar esos campos.",
            "Compara transacciones, consultas, validación y escalabilidad disponibles en los motores concretos; no decidas solo por la etiqueta SQL o NoSQL."
        ],
        resultado: "Una base relacional SQL suele ser un punto de partida natural para las transferencias por sus relaciones y transacciones. Una base documental NoSQL puede encajar con el catálogo variable, siempre que se definan validaciones y consultas adecuadas."
    },
    ideasClave: [
        "NoSQL incluye modelos distintos; una base documental puede guardar documentos con campos variables.",
        "Escalabilidad horizontal es repartir datos o carga entre varios servidores; no es exclusiva de NoSQL.",
        "Las garantías ACID y las opciones de escalado dependen del motor y su configuración."
    ],
    retoAplicacion: {
        pregunta: "Una aplicación debe procesar transferencias y además guardar perfiles de productos con atributos variables. ¿Tienes que usar el mismo modelo para ambos casos?",
        respuesta: "No necesariamente. SQL puede ser adecuado para las transferencias y una base documental para el catálogo. Considera requisitos de consistencia, integración, operación y costos antes de combinar motores."
    },
    descripcionRecurso: "Comparación equilibrada entre tablas relacionales y modelos NoSQL, con una nota de que escalabilidad y transacciones dependen del motor.",
    recursoHtml: `
        <img src="assets/visuales/programacion/sql-vs-nosql.svg"
         alt="Comparación entre modelo relacional SQL y varios modelos NoSQL; ambos pueden escalar y admitir transacciones según el motor">`,
    videoId: "8K1PKSqHFRQ",
    videoTitulo: "¿SQL o NoSQL? ¿Cuál base de datos es mejor? — EDteam",
    ejercicioPregunta: "¿Cuál es una característica distintiva de las bases de datos NoSQL orientadas a documentos como MongoDB?",
    opciones: [
        "A) Obligan a definir todas las columnas y tipos de datos antes de insertar el primer registro.",
        "B) Almacenan información en estructuras flexibles similares a JSON, permitiendo que los registros tengan distintos campos.",
        "C) Solo funcionan en computadoras sin conexión a internet.",
        "D) No permiten realizar búsquedas ni filtros sobre los datos almacenados."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! Las bases de datos documentales manejan esquemas dinámicos en formato JSON/BSON, facilitando la evolución rápida de los modelos de datos.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿Cuál es una característica distintiva de las bases de datos NoSQL orientadas a documentos como MongoDB?",
            opciones: [
                "A) Obligan a definir todas las columnas y tipos de datos antes de insertar el primer registro.",
                "B) Almacenan información en estructuras flexibles similares a JSON, permitiendo que los registros tengan distintos campos.",
                "C) Solo funcionan en computadoras sin conexión a internet.",
                "D) No permiten realizar búsquedas ni filtros sobre los datos almacenados."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Las bases de datos documentales manejan esquemas dinámicos en formato JSON/BSON, facilitando la evolución rápida de los modelos de datos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿En qué escenario resulta más recomendable elegir una base de datos relacional (SQL) con propiedades ACID?",
            opciones: [
                "A) Un sistema bancario de transferencias financieras donde cada transacción requiere consistencia estricta.",
                "B) Un sistema de caché temporal de sesiones de usuario en memoria RAM.",
                "C) El almacenamiento de millones de registros de sensores IoT con formatos variables cada segundo.",
                "D) Una red social enfocada exclusivamente en recomendaciones de grafos en tiempo real."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! Las operaciones financieras exigen integridad transaccional estricta (ACID) para garantizar que el dinero no se duplique ni se pierda ante fallos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué significa que una base de datos NoSQL favorezca la \"escalabilidad horizontal\"?",
            opciones: [
                "A) Que solo puede crecer aumentando la memoria RAM de un único servidor central.",
                "B) Que permite distribuir la carga y el almacenamiento añadiendo más servidores económicos en paralelo (clúster).",
                "C) Que las tablas solo pueden crecer en número de columnas pero no de filas.",
                "D) Que reduce automáticamente el tamaño de las imágenes almacenadas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! El escalamiento horizontal distribuye los datos entre múltiples nodos o servidores, permitiendo soportar tráfico masivo y alta disponibilidad.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Una plataforma recibe lecturas JSON de sensores con campos que varían según el dispositivo y necesita distribuir la carga entre varios servidores. ¿Qué opción encaja mejor con esos requisitos?",
            opciones: [
                "A) Una hoja de cálculo compartida como base principal.",
                "B) Una base documental NoSQL como MongoDB, evaluando el esquema y la estrategia de escalado.",
                "C) Un único archivo de texto plano sin índices.",
                "D) Una tabla relacional sin identificadores ni restricciones."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Una base documental permite almacenar documentos con campos variables y MongoDB ofrece opciones de escalado horizontal.",
            retroalimentacionIncorrecta: "Considera un modelo documental para datos JSON variables y evalúa cómo distribuir la carga."
        },
        {
            pregunta: "Un sistema de pedidos necesita relacionar clientes, productos e inventario, y aplicar restricciones para evitar referencias inválidas. ¿Qué modelo es una opción natural?",
            opciones: [
                "A) Una base relacional SQL con llaves y restricciones adecuadas.",
                "B) Archivos de texto independientes sin identificadores.",
                "C) Una base clave-valor sin modelar las relaciones.",
                "D) Una carpeta con un archivo por cada pedido."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! El modelo relacional permite expresar relaciones mediante llaves y aplicar restricciones de integridad.",
            retroalimentacionIncorrecta: "Elige el modelo que represente relaciones y restricciones referenciales de forma explícita."
        }
    ],
    referencias: [
        {
            titulo: "W3Schools. SQL Tutorial.",
            url: "https://www.w3schools.com/sql/"
        },
        {
            titulo: "W3Schools. MongoDB Tutorial.",
            url: "https://www.w3schools.com/mongodb/"
        },
        {
            titulo: "MongoDB Manual. What is MongoDB?",
            url: "https://www.mongodb.com/docs/manual/"
        },
        {
            titulo: "EDteam. ¿SQL o NoSQL? ¿Cuál base de datos es mejor? (video en español).",
            url: "https://www.youtube.com/watch?v=8K1PKSqHFRQ"
        }
    ],
    retoPractico: {
        tipo: "clasificar",
        titulo: "Elige el modelo de datos adecuado",
        instrucciones: "Clasifica cada escenario según el modelo que mejor encaja con sus requisitos. Arrastra una tarjeta a SQL o NoSQL; también puedes seleccionarla y tocar la categoría.",
        categorias: [
            { id: "sql", nombre: "SQL · Relacional" },
            { id: "nosql", nombre: "NoSQL · Flexible o distribuido" }
        ],
        items: [
            { id: "bank-transfers", texto: "Transferencias bancarias que requieren transacciones ACID.", categoria: "sql" },
            { id: "dynamic-catalog", texto: "Catálogo de productos con campos distintos según su categoría.", categoria: "nosql" },
            { id: "orders-relations", texto: "Pedidos que deben referenciar clientes y productos existentes.", categoria: "sql" },
            { id: "sensor-events", texto: "Eventos de sensores con campos variables y carga distribuida.", categoria: "nosql" }
        ]
    },
    actividadInteractiva: {
        instrucciones: "Elige un tipo de base de datos para cada caso y explica tu decisión: (1) transferencias bancarias que requieren consistencia transaccional; (2) catálogo de productos con atributos distintos según su categoría.",
        solucion: "Para las transferencias, SQL es una opción natural por sus transacciones ACID y relaciones explícitas. Para el catálogo variable, una base documental NoSQL puede facilitar documentos con campos distintos. La elección final también depende de requisitos de consistencia, consultas y operación."
    }
};
