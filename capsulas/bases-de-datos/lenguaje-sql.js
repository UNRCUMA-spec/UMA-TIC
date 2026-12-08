export default {
    orden: 26,
    vista: 'redisenada',

    id: 13,
    titulo: "Lenguaje SQL: Comandos Esenciales DDL y DML",
    imagenPortada: "assets/images/portadas/portada-lenguaje-sql.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Comandos DDL para definir estructuras y comandos DML para insertar, actualizar y eliminar datos.",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["SQL", "ConsultasSQL", "DDL", "DML", "BasesDeDatosRelacionales"],
    explicacion: `SQL (Structured Query Language) permite definir estructuras y consultar o modificar datos en bases relacionales. Una sentencia indica la operación y la tabla sobre la que se realiza; las cláusulas seleccionan columnas, aportan valores o limitan qué filas se afectan. Conviene distinguir las operaciones sobre el esquema de las operaciones sobre los registros.

<br><br><strong>DDL (Data Definition Language):</strong> Define o cambia los objetos y la estructura de la base de datos. <code>CREATE TABLE</code> crea una tabla, <code>ALTER TABLE</code> modifica su estructura y <code>DROP TABLE</code> elimina la tabla. Estas operaciones no son equivalentes a borrar una fila: <code>DROP</code> elimina el objeto y puede afectar todos sus datos, por lo que debe ejecutarse con cuidado.

<br><strong>DML (Data Manipulation Language):</strong> Trabaja con los registros. <code>INSERT INTO alumnos (id, nombre, semestre) VALUES (10, 'Ana', 7);</code> agrega una fila. <code>SELECT nombre, correo FROM alumnos WHERE semestre = 7;</code> consulta columnas específicas y filtra filas. <code>UPDATE alumnos SET correo = 'ana@ejemplo.com' WHERE id = 10;</code> modifica un registro filtrado. <code>DELETE FROM alumnos WHERE id = 10;</code> elimina la fila indicada. En algunas clasificaciones, <code>SELECT</code> se separa de DML y se llama DQL (lenguaje de consulta); aquí se agrupa con las operaciones de manipulación para facilitar el aprendizaje de CRUD.

<br><strong>La función de WHERE:</strong> Esta cláusula establece una condición para seleccionar filas. En un <code>SELECT</code> determina qué resultados se muestran; en un <code>UPDATE</code> o <code>DELETE</code> limita qué filas se modifican o eliminan. Sin <code>WHERE</code>, el <code>UPDATE</code> cambia todas las filas y el <code>DELETE</code> elimina todas las filas de la tabla.

<br><strong>Antes de ejecutar cambios:</strong> Revisa la condición con un <code>SELECT</code> equivalente, confirma que identifica exactamente las filas esperadas y, en un sistema real, considera respaldos y transacciones para poder revisar o revertir la operación cuando el motor lo permita.`,
    ejemploResuelto: {
        titulo: "Actualiza un correo sin modificar otras filas",
        pasos: [
            "Consulta primero la fila con id 10 para comprobar que corresponde a Ana.",
            "Usa UPDATE con SET para asignar el correo y WHERE id = 10 para acotar la modificación.",
            "Vuelve a consultar la fila para confirmar el resultado."
        ],
        codigo: `SELECT id, nombre, correo FROM alumnos WHERE id = 10;

UPDATE alumnos
SET correo = 'ana@ejemplo.com'
WHERE id = 10;

SELECT id, nombre, correo FROM alumnos WHERE id = 10;`,
        resultado: "Solo se actualiza la fila cuyo id es 10. Si se omite WHERE, se modificaría el correo de todas las filas; por eso se verifica el filtro antes de ejecutar."
    },
    ideasClave: [
        "DDL cambia objetos y estructuras; DML consulta o modifica registros.",
        "WHERE delimita las filas de SELECT, UPDATE y DELETE.",
        "Comprueba el filtro con SELECT antes de actualizar o borrar datos."
    ],
    retoAplicacion: {
        pregunta: "¿Qué efecto tendría ejecutar UPDATE alumnos SET semestre = 8; sin WHERE y cómo limitarías el cambio a una sola alumna?",
        respuesta: "Se cambiaría el semestre de todas las filas. Agrega una condición que identifique a la alumna, por ejemplo WHERE id = 10, y verifica primero la fila con SELECT."
    },
    descripcionRecurso: "Infografía que distingue DDL para definir estructuras de DML para consultar, insertar, actualizar y eliminar registros.",
    recursoHtml: `
        <img src="assets/visuales/programacion/comandossql.jpg"
         alt="Comparación visual entre comandos DDL y DML y sintaxis básica de SELECT">`,
    videoId: "YpTK1_hA43Q",
    videoTitulo: "Tipos de comandos SQL: DDL, DML, DCL y TCL — Ingenioteka",
    ejercicioPregunta: "¿A qué sublenguaje de SQL pertenecen los comandos CREATE, ALTER y DROP?",
    opciones: [
        "A) DML (Lenguaje de Manipulación de Datos).",
        "B) DDL (Lenguaje de Definición de Datos).",
        "C) DCL (Lenguaje de Control de Datos).",
        "D) HTML (Lenguaje de Marcado de Hipertexto)."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! Los comandos DDL se encargan de crear, alterar o eliminar la estructura de tablas, vistas y esquemas en la base de datos.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿A qué sublenguaje de SQL pertenecen los comandos CREATE, ALTER y DROP?",
            opciones: [
                "A) DML (Lenguaje de Manipulación de Datos).",
                "B) DDL (Lenguaje de Definición de Datos).",
                "C) DCL (Lenguaje de Control de Datos).",
                "D) HTML (Lenguaje de Marcado de Hipertexto)."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Los comandos DDL se encargan de crear, alterar o eliminar la estructura de tablas, vistas y esquemas en la base de datos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué sucede si ejecutas la instrucción \"DELETE FROM usuarios;\" omitiendo la cláusula WHERE?",
            opciones: [
                "A) El sistema marca un error de sintaxis y no ejecuta nada.",
                "B) Se elimina únicamente el último registro ingresado.",
                "C) Se eliminan absolutamente todos los registros contenidos en la tabla \"usuarios\".",
                "D) Se borra únicamente la estructura de las columnas pero se conservan los datos."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! Sin la cláusula WHERE para filtrar filas específicas, DELETE actúa sobre la totalidad de los registros de la tabla.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué instrucción SQL permite obtener el nombre y correo de los alumnos inscritos en el séptimo semestre?",
            opciones: [
                "A) SELECT nombre, correo FROM alumnos WHERE semestre = 7;",
                "B) INSERT INTO alumnos (nombre, correo) VALUES (7);",
                "C) UPDATE alumnos SET semestre = 7;",
                "D) ALTER TABLE alumnos ADD semestre 7;"
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! SELECT especifica las columnas a mostrar, FROM indica la tabla de origen y WHERE filtra los registros del semestre 7.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Necesitas agregar a Ana, con id 10 y semestre 7, a la tabla alumnos. ¿Qué consulta inserta un registro nuevo?",
            opciones: [
                "A) `UPDATE alumnos SET id = 10;`",
                "B) `INSERT INTO alumnos (id, nombre, semestre) VALUES (10, 'Ana', 7);`",
                "C) `DELETE FROM alumnos WHERE id = 10;`",
                "D) `ALTER TABLE alumnos ADD Ana;`"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! `INSERT INTO` agrega una fila y `VALUES` proporciona los valores de sus columnas.",
            retroalimentacionIncorrecta: "Busca el comando DML que agrega una fila nueva."
        },
        {
            pregunta: "Debes cambiar el correo de la alumna con id 10 sin modificar a los demás. ¿Qué consulta es segura?",
            opciones: [
                "A) `UPDATE alumnos SET correo = 'ana@ejemplo.com';`",
                "B) `DELETE FROM alumnos WHERE id = 10;`",
                "C) `UPDATE alumnos SET correo = 'ana@ejemplo.com' WHERE id = 10;`",
                "D) `ALTER TABLE alumnos ADD correo;`"
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! `WHERE id = 10` limita la actualización a la fila objetivo.",
            retroalimentacionIncorrecta: "Una actualización sin WHERE puede modificar todas las filas; filtra por el identificador de la alumna."
        }
    ],
    referencias: [
        {
            titulo: "W3Schools. SQL Tutorial.",
            url: "https://www.w3schools.com/sql/"
        },
        {
            titulo: "W3Schools. SQL INSERT INTO Statement.",
            url: "https://www.w3schools.com/sql/sql_insert.asp"
        },
        {
            titulo: "W3Schools. SQL UPDATE Statement.",
            url: "https://www.w3schools.com/sql/sql_update.asp"
        },
        {
            titulo: "Ingenioteka. Tipos de comandos SQL: DDL, DML, DCL y TCL (video en español).",
            url: "https://www.youtube.com/watch?v=YpTK1_hA43Q"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Escribe una consulta SQL segura",
        instrucciones: "Consulta el nombre y correo de los alumnos del semestre 7. Escribe una sentencia SELECT con el filtro correspondiente.",
        placeholder: "SELECT nombre, correo\nFROM alumnos\nWHERE semestre = 7;",
        requeridas: ["SELECT NOMBRE, CORREO", "FROM ALUMNOS", "WHERE", "SEMESTRE = 7"]
    },
    actividadInteractiva: {
        instrucciones: "En una tabla alumnos(id, nombre, correo, semestre), escribe una consulta para listar nombre y correo de quienes cursan el semestre 7. Después actualiza el correo de la alumna con id 10 sin afectar a otras filas.",
        solucion: "Consulta: SELECT nombre, correo FROM alumnos WHERE semestre = 7;. Actualización: UPDATE alumnos SET correo = 'ana@ejemplo.com' WHERE id = 10;. El filtro WHERE limita el cambio al registro indicado."
    }
};
