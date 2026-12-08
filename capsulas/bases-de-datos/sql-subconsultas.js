export default {
    orden: 31,
    vista: 'redisenada',

    id: 17,
    titulo: "Subconsultas SQL: consultas dentro de consultas",
    imagenPortada: "assets/images/portadas/portada-sql-subconsultas.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Consulta SQL principal con una subconsulta que calcula el promedio para filtrar calificaciones superiores.",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "8 minutos",
    nivel: "Avanzado",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "Subconsultas", "EXISTS", "IN", "BasesDeDatos"],
    explicacion: `Una subconsulta es una consulta anidada dentro de otra. Se utiliza cuando el resultado de una consulta ayuda a definir qué filas necesita la consulta principal. Para resolverla, pregúntate primero qué información debe obtener la consulta interna y luego cómo usará ese resultado la consulta externa.

<br><br><strong>Subconsulta escalar:</strong> devuelve un solo valor, por ejemplo el promedio general de calificaciones. La consulta externa puede compararlo con cada calificación. Si la subconsulta devuelve varias filas donde se espera un único valor, el motor genera un error.

<br><strong>IN y EXISTS:</strong> <code>IN</code> comprueba si un valor pertenece al conjunto devuelto por la subconsulta; <code>EXISTS</code> comprueba si la subconsulta encuentra al menos una fila. Suelen ser útiles para expresar pertenencia o existencia sin construir manualmente una unión para cada caso.

<br><strong>Subconsulta correlacionada:</strong> hace referencia a una columna de la consulta externa y se evalúa en relación con cada fila candidata. Por ejemplo, <code>NOT EXISTS</code> puede encontrar estudiantes para quienes no existe una inscripción relacionada.

<br><strong>Cuidado con NULL:</strong> <code>NOT IN</code> puede producir resultados inesperados si el conjunto incluye un valor <code>NULL</code>, porque la comparación queda como desconocida. Cuando se quiere comprobar ausencia de filas relacionadas, <code>NOT EXISTS</code> suele expresar la intención con más claridad. Evita anidar por costumbre: para cada subconsulta, identifica qué valor o conjunto retorna y revisa cómo se compara.`,
    ejemploResuelto: {
        titulo: "Compara cada calificación con el promedio general",
        pasos: [
            "La consulta interna calcula un único promedio con AVG(calificacion).",
            "La consulta externa recorre las inscripciones y compara cada calificación con ese promedio.",
            "El operador > conserva las calificaciones estrictamente mayores que el promedio."
        ],
        codigo: `SELECT estudiante_id, curso_id, calificacion
FROM Inscripciones
WHERE calificacion > (
    SELECT AVG(calificacion)
    FROM Inscripciones
);`,
        resultado: "Se obtienen las inscripciones con calificación superior al promedio general. La subconsulta devuelve un solo valor, por lo que puede usarse en la comparación."
    },
    ideasClave: [
        "Una subconsulta puede devolver un valor, una lista de valores o filas cuya existencia se comprueba.",
        "IN compara contra un conjunto; EXISTS y NOT EXISTS comprueban si hay filas relacionadas.",
        "En una subconsulta correlacionada, la consulta interna usa un valor de la fila externa; revisa con cuidado la condición de relación."
    ],
    retoAplicacion: {
        pregunta: "Quieres listar estudiantes que no aparecen en Inscripciones. ¿Por qué NOT EXISTS puede ser más seguro que NOT IN?",
        respuesta: "NOT EXISTS comprueba directamente que no hay una fila relacionada. NOT IN puede dar resultados inesperados si el conjunto de la subconsulta incluye NULL."
    },
    descripcionRecurso: "Diagrama de una consulta externa que compara filas con un promedio calculado por una subconsulta escalar.",
    recursoHtml: `
        <div class="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch" aria-label="Consulta externa que usa el resultado de una subconsulta">
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p class="text-xs font-bold uppercase tracking-wider text-blue-800">Consulta externa</p>
                <p class="mt-3 font-mono text-sm text-slate-800">SELECT ...</p>
                <p class="mt-2 font-mono text-sm text-slate-800">WHERE calificacion &gt; ( ... )</p>
                <p class="mt-3 text-sm text-slate-600">Compara cada fila con el valor que regresa la consulta interna.</p>
            </div>
            <span class="flex items-center justify-center text-2xl font-bold text-vino-800" aria-hidden="true">←</span>
            <div class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <p class="text-xs font-bold uppercase tracking-wider text-violet-800">Subconsulta escalar</p>
                <p class="mt-3 font-mono text-sm text-slate-800">SELECT AVG(calificacion)</p>
                <p class="font-mono text-sm text-slate-800">FROM Inscripciones</p>
                <p class="mt-3 text-sm text-slate-600">Devuelve un promedio para que la consulta externa lo use.</p>
            </div>
        </div>`,
    videoId: "l7PvZKSCWiw",
    videoTitulo: "Subconsultas SQL Server: IN, NOT IN, EXISTS y NOT EXISTS — Marianna Garcia",
    quiz: [
        {
            pregunta: "¿Qué debe devolver una subconsulta escalar colocada después de WHERE calificacion > (...) ?",
            opciones: [
                "A) Exactamente un valor que pueda compararse con cada fila.",
                "B) Siempre varias tablas completas.",
                "C) Una orden de actualización.",
                "D) Un nombre de columna sin valor."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: una comparación escalar espera un solo valor; si la subconsulta devuelve varias filas, la consulta puede fallar.",
            retroalimentacionIncorrecta: "El operador > compara un valor de cada fila con un único resultado de la subconsulta."
        },
        {
            pregunta: "¿Qué comprueba EXISTS (subconsulta)?",
            opciones: [
                "A) Que todos los registros son idénticos.",
                "B) Que la subconsulta devuelve al menos una fila.",
                "C) Que la consulta externa no tiene columnas NULL.",
                "D) Que el resultado está ordenado."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Así es: EXISTS es verdadero cuando la subconsulta encuentra al menos una fila.",
            retroalimentacionIncorrecta: "EXISTS evalúa la presencia de filas, no el orden ni la igualdad de todos los valores."
        },
        {
            pregunta: "¿Por qué NOT IN puede ser problemático si el conjunto de la subconsulta contiene NULL?",
            opciones: [
                "A) Porque NULL puede hacer que la comparación resulte desconocida y afectar el filtrado.",
                "B) Porque NOT IN elimina automáticamente la tabla.",
                "C) Porque SQL no permite NULL en ninguna consulta.",
                "D) Porque NOT IN convierte números en texto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Correcto: la lógica de tres valores de SQL hace que una comparación con NULL pueda quedar como desconocida; NOT EXISTS evita ese caso en muchas comprobaciones de ausencia.",
            retroalimentacionIncorrecta: "Considera cómo se comporta una comparación cuando uno de sus valores es NULL."
        }
    ],
    referencias: [
        {
            titulo: "PostgreSQL Documentation. Subquery Expressions.",
            url: "https://www.postgresql.org/docs/current/functions-subquery.html"
        },
        {
            titulo: "W3Schools. SQL Subqueries.",
            url: "https://www.w3schools.com/sql/sql_subqueries.asp"
        },
        {
            titulo: "Marianna Garcia. Subconsultas SQL Server: IN, NOT IN, EXISTS y NOT EXISTS (video en español).",
            url: "https://www.youtube.com/watch?v=l7PvZKSCWiw"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Encuentra estudiantes sin inscripciones",
        instrucciones: "Escribe una consulta que liste el id y nombre de estudiantes para quienes no existe ninguna fila relacionada en Inscripciones. Usa una subconsulta correlacionada con NOT EXISTS.",
        placeholder: "SELECT e.id_estudiante, e.nombre\nFROM Estudiantes AS e\nWHERE NOT EXISTS (\n    SELECT 1\n    FROM Inscripciones AS i\n    WHERE i.estudiante_id = e.id_estudiante\n);",
        requeridas: ["SELECT", "FROM ESTUDIANTES", "WHERE NOT EXISTS", "SELECT 1", "FROM INSCRIPCIONES", "I.ESTUDIANTE_ID = E.ID_ESTUDIANTE"]
    },
    actividadInteractiva: {
        instrucciones: "Describe qué aporta la condición i.estudiante_id = e.id_estudiante dentro del NOT EXISTS y qué ocurriría si se omitiera.",
        solucion: "La condición correlaciona cada estudiante externo con sus inscripciones. Sin ella, NOT EXISTS comprobaría si la tabla Inscripciones está vacía en general, no si existe una inscripción para cada estudiante."
    }
};
