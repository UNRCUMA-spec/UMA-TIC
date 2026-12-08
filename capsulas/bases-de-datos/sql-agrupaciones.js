export default {
    orden: 30,
    vista: 'redisenada',

    id: 16,
    titulo: "SQL: agrupar y resumir datos con GROUP BY y HAVING",
    imagenPortada: "assets/images/portadas/portada-sql-agrupaciones.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "GROUP BY cuenta las filas por grupo y HAVING conserva el grupo que cumple la condición sobre COUNT.",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "GROUPBY", "HAVING", "Agregaciones", "BasesDeDatos"],
    explicacion: `Las funciones de agregación resumen varias filas y producen un resultado, por ejemplo, cuántas inscripciones hay o cuál es el promedio de calificaciones. Las más comunes son <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code> y <code>MAX</code>.

<br><br><strong>GROUP BY:</strong> reúne las filas que comparten un valor, como todas las inscripciones de un mismo curso. La consulta calcula las agregaciones por cada grupo. Si seleccionas una columna que no está agregada, normalmente debe aparecer en <code>GROUP BY</code>.

<br><strong>WHERE y HAVING no son intercambiables:</strong> <code>WHERE</code> filtra filas antes de formar grupos; <code>HAVING</code> filtra los grupos ya calculados y permite condiciones sobre agregaciones, como <code>HAVING AVG(calificacion) &gt;= 8</code>.

<br><strong>Orden mental para resolver:</strong> primero identifica la población de filas con <code>FROM</code> y, si hace falta, <code>JOIN</code>; aplica filtros de fila con <code>WHERE</code>; define grupos con <code>GROUP BY</code>; calcula métricas; y finalmente filtra grupos con <code>HAVING</code>. <code>ORDER BY</code> sirve para ordenar el resultado final.

<br><strong>Errores comunes:</strong> intentar escribir <code>WHERE AVG(...)</code>, olvidar una columna no agregada en <code>GROUP BY</code>, o contar filas después de una unión que multiplica registros. Define qué significa cada fila antes de elegir <code>COUNT(*)</code> o una columna concreta.`,
    ejemploResuelto: {
        titulo: "Encuentra cursos con promedio de 8 o más",
        pasos: [
            "Parte de Inscripciones, donde cada fila representa a una persona inscrita en un curso.",
            "Agrupa por curso y calcula cuántas calificaciones hay y su promedio.",
            "Usa HAVING para conservar únicamente los grupos cuyo promedio alcanza 8."
        ],
        codigo: `SELECT curso_id,
       COUNT(*) AS total_inscripciones,
       AVG(calificacion) AS promedio
FROM Inscripciones
GROUP BY curso_id
HAVING AVG(calificacion) >= 8
ORDER BY promedio DESC;`,
        resultado: "La consulta devuelve una fila por curso, con el total de inscripciones y su promedio, ordenada desde el promedio más alto."
    },
    ideasClave: [
        "COUNT, SUM, AVG, MIN y MAX resumen valores de varias filas.",
        "GROUP BY define qué filas forman cada grupo.",
        "WHERE filtra filas antes de agrupar; HAVING filtra grupos después de agregar."
    ],
    retoAplicacion: {
        pregunta: "Quieres calcular el promedio por curso solo con calificaciones aprobatorias y mostrar únicamente cursos con al menos cinco aprobados. ¿Qué cláusula filtra cada condición?",
        respuesta: "Usa WHERE para filtrar las filas con calificación aprobatoria antes de agrupar; después usa GROUP BY curso_id y HAVING COUNT(*) >= 5 para filtrar los grupos."
    },
    descripcionRecurso: "Flujo de una consulta de resumen: filtrar filas, agruparlas, calcular métricas y filtrar los grupos resultantes.",
    recursoHtml: `
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Orden lógico para filtrar y agrupar datos">
            <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">
                <p class="text-xs font-bold uppercase text-blue-800">1 · Filas</p>
                <p class="mt-2 text-sm text-slate-700"><code>FROM</code> reúne los registros de origen.</p>
            </div>
            <div class="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p class="text-xs font-bold uppercase text-amber-800">2 · Filtro previo</p>
                <p class="mt-2 text-sm text-slate-700"><code>WHERE</code> descarta filas antes de agrupar.</p>
            </div>
            <div class="rounded-xl border border-violet-200 bg-violet-50 p-4">
                <p class="text-xs font-bold uppercase text-violet-800">3 · Grupos</p>
                <p class="mt-2 text-sm text-slate-700"><code>GROUP BY</code> reúne filas con la misma clave.</p>
            </div>
            <div class="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p class="text-xs font-bold uppercase text-emerald-800">4 · Resumen</p>
                <p class="mt-2 text-sm text-slate-700"><code>COUNT</code> y <code>AVG</code> calculan por grupo.</p>
            </div>
            <div class="rounded-xl border border-rose-200 bg-rose-50 p-4 sm:col-span-2 lg:col-span-1">
                <p class="text-xs font-bold uppercase text-rose-800">5 · Grupos</p>
                <p class="mt-2 text-sm text-slate-700"><code>HAVING</code> conserva grupos que cumplen la agregación.</p>
            </div>
        </div>`,
    videoId: "qBaK3sA-5rY",
    videoTitulo: "APRENDE SQL! GROUP BY y HAVING: 5 ejercicios resueltos — Ctrl Profe",
    quiz: [
        {
            pregunta: "¿Qué cláusula permite conservar solo grupos cuyo promedio es mayor o igual a 8?",
            opciones: [
                "A) WHERE AVG(calificacion) >= 8",
                "B) HAVING AVG(calificacion) >= 8",
                "C) ORDER BY AVG(calificacion) >= 8",
                "D) DISTINCT AVG(calificacion) >= 8"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: HAVING se aplica a los grupos y puede evaluar el resultado de una función de agregación.",
            retroalimentacionIncorrecta: "La condición depende de AVG después de agrupar; usa la cláusula que filtra grupos."
        },
        {
            pregunta: "¿Cuál es la diferencia entre WHERE y HAVING en una consulta agrupada?",
            opciones: [
                "A) WHERE filtra filas antes de agrupar y HAVING filtra grupos después.",
                "B) WHERE ordena grupos y HAVING ordena filas.",
                "C) Son sinónimos y siempre producen el mismo resultado.",
                "D) HAVING solo puede filtrar texto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "Así es: WHERE actúa sobre filas individuales; HAVING actúa sobre los grupos ya formados.",
            retroalimentacionIncorrecta: "Recuerda la secuencia: primero se filtran filas, después se crean grupos y al final se filtran esos grupos."
        },
        {
            pregunta: "En un resumen por curso, ¿qué significa GROUP BY curso_id?",
            opciones: [
                "A) Ordena las filas por curso_id sin calcular grupos.",
                "B) Reúne las filas que comparten curso_id para calcular agregaciones por curso.",
                "C) Elimina todos los cursos repetidos de la tabla original.",
                "D) Filtra las calificaciones menores a cierto valor."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "Correcto: GROUP BY forma un grupo por cada valor distinto de curso_id para resumir sus filas.",
            retroalimentacionIncorrecta: "GROUP BY define grupos para las agregaciones; ordenar resultados corresponde a ORDER BY."
        }
    ],
    referencias: [
        {
            titulo: "PostgreSQL Documentation. GROUP BY and HAVING.",
            url: "https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-GROUP"
        },
        {
            titulo: "W3Schools. SQL GROUP BY.",
            url: "https://www.w3schools.com/sql/sql_groupby.asp"
        },
        {
            titulo: "Ctrl Profe. GROUP BY y HAVING: ejercicios resueltos (video en español).",
            url: "https://www.youtube.com/watch?v=qBaK3sA-5rY"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Resume las calificaciones por curso",
        instrucciones: "Escribe una consulta que cuente las inscripciones y calcule el promedio por curso. Muestra solo cursos con promedio de al menos 8 y ordena del promedio más alto al más bajo.",
        placeholder: "SELECT curso_id, COUNT(*) AS total, AVG(calificacion) AS promedio\nFROM Inscripciones\nGROUP BY curso_id\nHAVING AVG(calificacion) >= 8\nORDER BY promedio DESC;",
        requeridas: ["SELECT", "COUNT(*)", "AVG(CALIFICACION)", "FROM INSCRIPCIONES", "GROUP BY CURSO_ID", "HAVING AVG(CALIFICACION) > = 8", "ORDER BY"]
    },
    actividadInteractiva: {
        instrucciones: "Una compañera escribió WHERE AVG(calificacion) >= 8 en una consulta agrupada por curso. ¿Por qué falla la idea y qué cláusula debería usar?",
        solucion: "WHERE se evalúa antes de calcular los grupos, así que no puede filtrar el promedio agregado. La condición debe escribirse en HAVING, por ejemplo HAVING AVG(calificacion) >= 8."
    }
};
