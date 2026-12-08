export default {
    orden: 24,
    vista: 'redisenada',

    id: 11,
    titulo: "Fundamentos de Bases de Datos: El Modelo Relacional",
    imagenPortada: "assets/images/portadas/portada-modelo-relacional.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Tablas Clientes y Pedidos conectadas en una relación de uno a muchos mediante llaves primaria y foránea.",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["BasesDeDatos", "ModeloRelacional", "SGBD", "LlavePrimaria", "LlaveForanea"],
    explicacion: `El modelo relacional organiza los datos en relaciones que se representan como tablas. Su esquema define las columnas, los tipos de datos y las restricciones que deben cumplir los registros; cada fila representa una instancia y cada columna una propiedad. Esta organización permite consultar datos relacionados sin guardar repetidamente la misma información.

<br><br>Un Sistema Gestor de Bases de Datos (SGBD) como PostgreSQL, MySQL o SQL Server permite definir esas estructuras, almacenar y consultar los datos, atender accesos simultáneos y aplicar controles de integridad y permisos. También media entre las aplicaciones y los archivos donde se conserva la información.

<br><strong>Entidades, tablas y atributos:</strong> Una tabla representa un concepto, como Clientes, Pedidos o Productos. Sus columnas describen atributos (correo, fecha, precio) y sus filas contienen valores para una instancia concreta. Las restricciones, como <code>NOT NULL</code>, <code>UNIQUE</code> y <code>CHECK</code>, ayudan a impedir valores incompletos, duplicados o fuera de las reglas del dominio.

<br><strong>Llave Primaria (Primary Key - PK):</strong> Una columna o combinación de columnas única y no nula que identifica una fila. Puede ser una clave natural —por ejemplo, una matrícula si se garantiza que no se repite ni cambia— o un identificador creado para la tabla, como <code>id_cliente</code>. Una PK permite buscar y actualizar el registro correcto.

<br><strong>Llave Foránea (Foreign Key - FK):</strong> Una columna que referencia la PK de otra tabla. Si cada cliente puede tener varios pedidos, <code>Pedidos.cliente_id</code> apunta a <code>Clientes.id_cliente</code>; el SGBD puede rechazar referencias a clientes inexistentes y así mantener la integridad referencial. Para una relación de muchos a muchos, como estudiantes y cursos, se usa una tabla intermedia (por ejemplo, Inscripciones) con las llaves de ambas tablas.

<br><strong>Idea central:</strong> Las llaves conectan tablas sin copiar todos los datos relacionados en cada fila. Por ejemplo, un pedido conserva el identificador del cliente; el nombre y el correo se consultan en Clientes cuando hacen falta.`,
    ejemploResuelto: {
        titulo: "Relaciona clientes con sus pedidos",
        pasos: [
            "Crea una tabla Clientes e identifica cada fila con id_cliente como llave primaria.",
            "Crea Pedidos con su propia llave primaria y agrega cliente_id como llave foránea.",
            "Referencia Clientes.id_cliente desde Pedidos.cliente_id para que cada pedido apunte a un cliente existente."
        ],
        codigo: `CREATE TABLE Clientes (
    id_cliente INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE Pedidos (
    id_pedido INT PRIMARY KEY,
    fecha DATE NOT NULL,
    cliente_id INT NOT NULL,
    FOREIGN KEY (cliente_id) REFERENCES Clientes(id_cliente)
);`,
        resultado: "Un cliente puede tener varios pedidos. Cada pedido guarda el identificador del cliente, no una copia de su nombre; la llave foránea ayuda a evitar pedidos asociados a clientes inexistentes."
    },
    ideasClave: [
        "Las tablas representan entidades; sus columnas son atributos y sus filas son registros.",
        "La llave primaria identifica una fila con un valor único y no nulo.",
        "La llave foránea conecta tablas y puede hacer cumplir la integridad referencial."
    ],
    retoAplicacion: {
        pregunta: "Si una persona puede inscribirse a varios cursos y cada curso tiene muchas personas, ¿cómo representarías la relación?",
        respuesta: "Usa una tabla intermedia, por ejemplo Inscripciones, con estudiante_id y curso_id como llaves foráneas. La combinación de ambas puede ser la llave primaria si cada estudiante solo puede inscribirse una vez al mismo curso."
    },
    descripcionRecurso: "Relación de uno a muchos: la llave primaria de Clientes se referencia como llave foránea en Pedidos.",
    recursoHtml: `
        <img src="assets/visuales/programacion/modelo-clientes-pedidos.svg"
         alt="Tablas Clientes y Pedidos relacionadas por la llave primaria id_cliente y la llave foránea cliente_id">`,
    videoId: "ZZQhNYlN9QU",
    videoTitulo: "Modelo Entidad-Relación y llaves primarias y foráneas — J. Alberto Bernal",
    ejercicioPregunta: "¿Cuál es la función principal de una Llave Primaria (Primary Key) dentro de una tabla relacional?",
    opciones: [
        "A) Permitir que existan registros duplicados para agilizar las búsquedas.",
        "B) Identificar de forma única e irrepetible cada registro dentro de una tabla.",
        "C) Conectar automáticamente la base de datos con una interfaz web.",
        "D) Almacenar únicamente archivos multimedia de gran tamaño."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! La opción B es correcta porque la Llave Primaria garantiza la unicidad de cada fila, evitando ambigüedades al consultar, actualizar o relacionar registros.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿Cuál es la función principal de una Llave Primaria (Primary Key) dentro de una tabla relacional?",
            opciones: [
                "A) Permitir que existan registros duplicados para agilizar las búsquedas.",
                "B) Identificar de forma única e irrepetible cada registro dentro de una tabla.",
                "C) Conectar automáticamente la base de datos con una interfaz web.",
                "D) Almacenar únicamente archivos multimedia de gran tamaño."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! La Llave Primaria garantiza la unicidad de cada fila, evitando ambigüedades al consultar, actualizar o relacionar registros.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Si necesitas vincular la tabla \"Pedidos\" con la tabla \"Clientes\" para saber quién realizó cada compra, ¿qué elemento debes incluir en la tabla \"Pedidos\"?",
            opciones: [
                "A) Una Llave Foránea (Foreign Key) que apunte a la llave primaria de \"Clientes\".",
                "B) Una copia completa de todas las columnas de la tabla \"Clientes\".",
                "C) Un índice alfabético sin relación entre tablas.",
                "D) Un archivo de texto plano externo."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La Llave Foránea crea el puente referencial entre ambas tablas sin necesidad de duplicar toda la información del cliente en cada pedido.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué software actúa como intermediario entre los usuarios, las aplicaciones y los archivos físicos de la base de datos para garantizar su integridad y consulta?",
            opciones: [
                "A) El compilador del lenguaje de programación.",
                "B) El Sistema Gestor de Bases de Datos (SGBD).",
                "C) El sistema de control de versiones Git.",
                "D) El navegador web."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! El SGBD (como MySQL o PostgreSQL) gestiona el almacenamiento, la concurrencia, la seguridad y la ejecución de consultas sobre los datos.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Estás importando alumnos que pueden compartir nombre, pero cada uno tiene una matrícula única. ¿Qué campo conviene usar como llave primaria?",
            opciones: [
                "A) El nombre, porque es fácil de leer.",
                "B) La matrícula, porque identifica de forma única a cada alumno.",
                "C) La carrera, porque agrupa alumnos.",
                "D) La fecha de inscripción, porque cambia cada ciclo."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! La matrícula puede funcionar como llave primaria si cada valor es único y no nulo.",
            retroalimentacionIncorrecta: "Elige un campo único por alumno, no uno que pueda repetirse como el nombre o la carrera."
        },
        {
            pregunta: "Al registrar un pedido para el cliente 42, el sistema debe impedir que se use un cliente inexistente. ¿Cómo modelas esa relación?",
            opciones: [
                "A) `Pedidos.cliente_id` como llave foránea que referencia `Clientes.id_cliente`.",
                "B) Copiar todas las columnas de Clientes dentro de Pedidos.",
                "C) Usar el nombre del cliente como llave primaria de Pedidos.",
                "D) Guardar el cliente en un archivo de texto separado."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La llave foránea conecta el pedido con un cliente existente y ayuda a mantener la integridad referencial.",
            retroalimentacionIncorrecta: "Usa una llave foránea que apunte a la llave primaria de Clientes."
        }
    ],
    referencias: [
        {
            titulo: "W3Schools. SQL PRIMARY KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_primarykey.asp"
        },
        {
            titulo: "W3Schools. SQL FOREIGN KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_foreignkey.asp"
        },
        {
            titulo: "J. Alberto Bernal. Modelo Entidad-Relación y llaves primarias y foráneas (video en español).",
            url: "https://www.youtube.com/watch?v=ZZQhNYlN9QU"
        }
    ],
    retoPractico: {
        tipo: "codigo",
        titulo: "Modela clientes y pedidos con llaves",
        instrucciones: "Escribe SQL para crear las tablas Clientes y Pedidos. Define una llave primaria en cada tabla y una llave foránea en Pedidos que referencie Clientes.id_cliente.",
        placeholder: "CREATE TABLE Clientes (...);\nCREATE TABLE Pedidos (...);",
        requeridas: ["CREATE TABLE CLIENTES", "CREATE TABLE PEDIDOS", "PRIMARY KEY", "FOREIGN KEY", "REFERENCES CLIENTES"]
    },
    actividadInteractiva: {
        instrucciones: "Diseña las tablas Clientes y Pedidos para registrar varias compras por cliente. Define la llave primaria de cada tabla y el campo que las relaciona.",
        solucion: "Una solución posible es Clientes(id_cliente PK, nombre, correo) y Pedidos(id_pedido PK, fecha, cliente_id FK que referencia Clientes.id_cliente). Así cada pedido apunta a un cliente existente."
    }
};
