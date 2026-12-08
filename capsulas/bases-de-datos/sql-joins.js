export default {
    orden: 29,
    vista: 'redisenada',

    id: 15,
    titulo: "Consultas SQL con JOIN: relacionar tablas",
    imagenPortada: "assets/images/portadas/portada-sql-joins.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "INNER JOIN entre Estudiantes e Inscripciones que combina las filas con el mismo identificador.",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "JOIN", "LlavesForaneas", "Consultas", "BasesDeDatos"],
    explicacion: `Cuando los datos se distribuyen en tablas relacionadas —como Estudiantes, Inscripciones y Cursos—, una consulta suele necesitar información de más de una tabla. <code>JOIN</code> combina filas mediante una condición que compara las llaves relacionadas; esa condición se escribe en <code>ON</code>.

<br><br><strong>INNER JOIN:</strong> devuelve solo las filas que encuentran coincidencia en ambas tablas. Si un estudiante no tiene una inscripción, no aparecerá en el resultado de un <code>INNER JOIN</code> entre Estudiantes e Inscripciones.

<br><strong>LEFT JOIN:</strong> conserva todas las filas de la tabla escrita a la izquierda. Cuando no existe una coincidencia en la tabla derecha, sus columnas aparecen como <code>NULL</code>. Sirve, por ejemplo, para detectar estudiantes sin inscripciones con un filtro como <code>WHERE i.estudiante_id IS NULL</code>.

<br><strong>Cómo construir una unión:</strong> identifica qué columnas representan la relación, escribe cada unión con su propia condición <code>ON</code> y selecciona únicamente los campos necesarios. Si omites la condición o comparas columnas incorrectas, puedes obtener combinaciones sin sentido o muchas más filas de las esperadas.

<br><strong>Lectura del resultado:</strong> una fila de Inscripciones representa una relación entre un estudiante y un curso. Si un estudiante cursa tres materias, aparecerá tres veces en el resultado detallado: no es necesariamente una duplicación incorrecta, sino una fila por cada inscripción.`,
    ejemploResuelto: {
        titulo: "Lista estudiantes, cursos y calificaciones",
        pasos: [
            "Estudiantes se relaciona con Inscripciones mediante id_estudiante y estudiante_id.",
            "Inscripciones se relaciona con Cursos mediante curso_id e id_curso.",
            "Usa INNER JOIN para incluir solo inscripciones existentes y filtra las calificaciones desde WHERE."
        ],
        codigo: `SELECT e.nombre, c.nombre_curso, i.calificacion
FROM Estudiantes AS e
INNER JOIN Inscripciones AS i
    ON i.estudiante_id = e.id_estudiante
INNER JOIN Cursos AS c
    ON c.id_curso = i.curso_id
WHERE i.calificacion >= 8;`,
        resultado: "Se muestra una fila por cada inscripción con calificación de 8 o más, incluyendo el nombre del estudiante y el curso correspondiente."
    },
    ideasClave: [
        "JOIN combina filas de tablas relacionadas mediante una condición ON.",
        "INNER JOIN conserva coincidencias; LEFT JOIN conserva todas las filas de la tabla izquierda.",
        "Una fila por inscripción puede repetir el nombre del estudiante porque representa una relación distinta."
    ],
    retoAplicacion: {
        pregunta: "Quieres encontrar estudiantes que todavía no tienen ninguna inscripción. ¿Qué unión y condición usarías?",
        respuesta: "Usa Estudiantes LEFT JOIN Inscripciones ON Inscripciones.estudiante_id = Estudiantes.id_estudiante y filtra con WHERE Inscripciones.estudiante_id IS NULL."
    },
    descripcionRecurso: "Esquema de las llaves que conectan Estudiantes, Inscripciones y Cursos para construir una consulta con dos JOIN.",
    recursoHtml: `
        <div class="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center" aria-label="Relación entre estudiantes, inscripciones y cursos">
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <h3 class="font-bold text-blue-950">Estudiantes</h3>
                <p class="mt-2 text-sm text-slate-700"><code>id_estudiante</code> · PK</p>
                <p class="text-sm text-slate-700"><code>nombre</code></p>
            </div>
            <span class="text-center font-bold text-vino-800" aria-hidden="true">1 → N</span>
            <div class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <h3 class="font-bold text-violet-950">Inscripciones</h3>
                <p class="mt-2 text-sm text-slate-700"><code>estudiante_id</code> · FK</p>
                <p class="text-sm text-slate-700"><code>curso_id</code> · FK</p>
                <p class="text-sm text-slate-700"><code>calificacion</code></p>
            </div>
            <span class="text-center font-bold text-vino-800" aria-hidden="true">N → 1</span>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <h3 class="font-bold text-emerald-950">Cursos</h3>
                <p class="mt-2 text-sm text-slate-700"><code>id_curso</code> · PK</p>
                <p class="text-sm text-slate-700"><code>nombre_curso</code></p>
            </div>
        </div>`,
    videoId: "Kdzx3RKM658",
    videoTitulo: "JOIN en SQL: INNER JOIN, LEFT JOIN y cuándo usar cada uno — DataBoosters",
    quiz: [
        {
            pregunta: "¿Qué parte de la consulta especifica cómo se relacionan dos tablas en un JOIN?",
            opciones: [
                "A) ORDER BY",
                "B) ON",
                "C) DISTINCT",
                "D) LIMIT"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: ON compara las columnas relacionadas, como una llave foránea con la llave primaria correspondiente.",
            retroalimentacionIncorrecta: "Busca la cláusula que expresa la condición de coincidencia entre las columnas de ambas tablas."
        },
        {
            pregunta: "¿Qué resultado conserva un LEFT JOIN entre Estudiantes e Inscripciones?",
            opciones: [
                "A) Solo estudiantes que ya tienen una inscripción.",
                "B) Todos los estudiantes; las columnas de inscripción quedan en NULL si no hay coincidencia.",
                "C) Solo inscripciones cuyos estudiantes fueron eliminados.",
                "D) Una fila por cada combinación posible de ambas tablas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Así es: LEFT JOIN conserva todas las filas de la tabla izquierda y completa con NULL cuando no encuentra pareja.",
            retroalimentacionIncorrecta: "LEFT JOIN conserva la tabla ubicada a su izquierda, incluso cuando no hay coincidencia a la derecha."
        },
        {
            pregunta: "Una estudiante aparece tres veces en un resultado unido con Inscripciones y cursa tres materias. ¿Qué explicación es la más probable?",
            opciones: [
                "A) El JOIN siempre duplica datos por un error.",
                "B) Cada fila representa una inscripción distinta de esa estudiante.",
                "C) La llave primaria se convirtió automáticamente en NULL.",
                "D) SQL repitió filas porque faltó ORDER BY."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: una fila por inscripción es el resultado esperado cuando una estudiante se relaciona con varios cursos.",
            retroalimentacionIncorrecta: "Revisa la cardinalidad: una estudiante puede tener varias filas relacionadas en Inscripciones."
        }
    ],
    referencias: [
        {
            titulo: "PostgreSQL Documentation. Table Expressions — Joins Between Tables.",
            url: "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-JOIN"
        },
        {
            titulo: "W3Schools. SQL JOIN.",
            url: "https://www.w3schools.com/sql/sql_join.asp"
        },
        {
            titulo: "DataBoosters. JOIN en SQL: INNER JOIN, LEFT JOIN y cuándo usar cada uno (video en español).",
            url: "https://www.youtube.com/watch?v=Kdzx3RKM658"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Consulta las calificaciones relacionadas",
        instrucciones: "Escribe una consulta que muestre nombre del estudiante, nombre del curso y calificación para las inscripciones con calificación de al menos 8. Relaciona las tres tablas con sus llaves.",
        placeholder: "SELECT e.nombre, c.nombre_curso, i.calificacion\nFROM Estudiantes e\nJOIN Inscripciones i ON i.estudiante_id = e.id_estudiante\nJOIN Cursos c ON c.id_curso = i.curso_id\nWHERE i.calificacion >= 8;",
        requeridas: ["SELECT", "FROM ESTUDIANTES", "JOIN INSCRIPCIONES", "ON", "JOIN CURSOS", "CALIFICACION > = 8"]
    },
    actividadInteractiva: {
        instrucciones: "Explica por qué una consulta con INNER JOIN no muestra a estudiantes sin inscripciones y cómo cambiarías el enfoque para encontrarlos.",
        solucion: "INNER JOIN solo devuelve coincidencias. Para encontrar quienes no tienen inscripción, conserva todos los estudiantes con LEFT JOIN y filtra las filas donde la llave de Inscripciones sea NULL."
    }
};
