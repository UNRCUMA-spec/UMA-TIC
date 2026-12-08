export default {
    orden: 25,
    vista: 'redisenada',

    id: 12,
    titulo: "Normalización de Bases de Datos: Evitando la Redundancia",
    imagenPortada: "assets/images/portadas/portada-normalizacion.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Una tabla con nombres repetidos se separa en Clientes y Pedidos para evitar la redundancia.",
    area: "Datos, sistemas de información e inteligencia artificial",
    duracion: "5 a 7 minutos",
    nivel: "Intermedio",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Normalizacion", "BasesDeDatos", "FormasNormales", "IntegridadDatos", "DisenoBD"],
    explicacion: `La normalización organiza los datos y sus dependencias para reducir duplicaciones innecesarias y evitar anomalías. Si una tabla de pedidos repite el nombre y el correo del cliente en cada compra, cambiar el correo exige corregir muchas filas: si alguna queda sin actualizar, la base contiene versiones contradictorias. También se dificulta registrar un cliente antes de que tenga pedidos o borrar un pedido sin perder los datos del cliente.

<br><br>Las formas normales se aplican progresivamente: para llegar a 2FN, la tabla ya debe cumplir 1FN; para llegar a 3FN, debe cumplir 2FN. El objetivo no es dividir tablas sin criterio, sino que cada dato se guarde en el lugar que corresponde según lo que representa y de qué depende.

<br><strong>Primera Forma Normal (1FN):</strong> Cada celda contiene un solo valor atómico y no hay grupos repetidos de columnas. En vez de guardar <code>5512345678, 5587654321</code> en una celda de Teléfonos, cada teléfono se registra como un valor individual —por ejemplo, en una tabla Teléfonos relacionada con el contacto—. Esto permite buscar, validar o modificar un número de forma independiente.

<br><strong>Segunda Forma Normal (2FN):</strong> La tabla cumple 1FN y cada atributo no clave depende de toda la llave primaria, no solo de una parte. Esta regla es relevante cuando la llave es compuesta. Si Inscripciones usa <code>(estudiante_id, curso_id)</code>, el nombre del estudiante depende únicamente de <code>estudiante_id</code>, mientras que la calificación podría depender de la combinación completa; por eso el nombre corresponde a Estudiantes.

<br><strong>Tercera Forma Normal (3FN):</strong> La tabla cumple 2FN y evita dependencias transitivas entre atributos no clave. Por ejemplo, si <code>departamento_id</code> determina <code>departamento_nombre</code>, ese nombre pertenece a Departamentos y no debe repetirse en cada registro de Empleados.

<br><strong>Resultado y criterio:</strong> Separar Clientes, Pedidos y DetallePedido reduce anomalías y conserva las relaciones mediante llaves foráneas. Después se pueden reunir los datos necesarios con consultas y uniones (<code>JOIN</code>). En algunos sistemas se acepta duplicación deliberada para mejorar lecturas, pero debe ser una decisión consciente con reglas para mantener consistencia, no un efecto accidental del diseño.`,
    ejemploResuelto: {
        titulo: "Normaliza las inscripciones de un curso",
        pasos: [
            "En Inscripciones, deja una fila por estudiante y curso y un valor por celda: así cumples 1FN.",
            "Con la llave compuesta (estudiante_id, curso_id), mueve estudiante_nombre a Estudiantes y curso_nombre a Cursos; cada nombre depende de una parte de la llave, no de la combinación completa. La calificación sí puede depender de ambas.",
            "Si el nombre del departamento depende de departamento_id y este se guarda en Cursos, crea Departamentos y conserva en Cursos solo la llave foránea. Así quitas esa dependencia transitiva y avanzas a 3FN."
        ],
        codigo: `Estudiantes(estudiante_id PK, estudiante_nombre)
Cursos(curso_id PK, curso_nombre, departamento_id FK)
Departamentos(departamento_id PK, departamento_nombre)
Inscripciones(estudiante_id FK, curso_id FK, calificacion,
              PK(estudiante_id, curso_id))`,
        resultado: "El nombre del estudiante y del curso se guarda una vez en sus tablas; Inscripciones conserva la relación y la calificación. Si cambia un nombre, se actualiza en un solo lugar."
    },
    ideasClave: [
        "1FN requiere valores atómicos y sin grupos repetidos.",
        "2FN elimina dependencias de atributos no clave respecto de solo una parte de una llave compuesta.",
        "3FN elimina dependencias transitivas entre atributos no clave; normalizar reduce anomalías, aunque las consultas pueden necesitar JOIN."
    ],
    retoAplicacion: {
        pregunta: "En una tabla con llave (estudiante_id, curso_id), estudiante_nombre depende solo de estudiante_id. ¿Qué cambio harías y qué forma normal se incumple?",
        respuesta: "Hay una dependencia parcial que incumple 2FN. Mueve estudiante_nombre a Estudiantes y conserva en Inscripciones estudiante_id como llave foránea."
    },
    descripcionRecurso: "Comparación de un registro de pedido con datos repetidos y su separación en Clientes, Pedidos, DetallePedido y Productos, con llaves para reconstruir las relaciones.",
    recursoHtml: `
        <img src="assets/visuales/programacion/normalizacion-pedidos.svg"
         alt="Esquema antes y después de normalizar: Clientes, Pedidos, DetallePedido y Productos relacionados por llaves">`,
    videoId: "kvt2wE-q-yY",
    videoTitulo: "Normalización en bases de datos con ejercicio — TodoCode",
    ejercicioPregunta: "¿Cuál es el objetivo principal de aplicar la normalización en el diseño de una base de datos relacional?",
    opciones: [
        "A) Aumentar la duplicidad de datos para tener respaldos en cada tabla.",
        "B) Minimizar la redundancia de datos y evitar anomalías de inserción, actualización y eliminación.",
        "C) Convertir todas las tablas en un único archivo de texto plano.",
        "D) Eliminar el uso de llaves primarias y foráneas."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! La normalización organiza los atributos en tablas cohesivas para evitar que un mismo dato se repita innecesariamente y genere inconsistencias al modificarse.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "¿Cuál es el objetivo principal de aplicar la normalización en el diseño de una base de datos relacional?",
            opciones: [
                "A) Aumentar la duplicidad de datos para tener respaldos en cada tabla.",
                "B) Minimizar la redundancia de datos y evitar anomalías de inserción, actualización y eliminación.",
                "C) Convertir todas las tablas en un único archivo de texto plano.",
                "D) Eliminar el uso de llaves primarias y foráneas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! La normalización organiza los atributos en tablas cohesivas para evitar que un mismo dato se repita innecesariamente y genere inconsistencias al modificarse.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "En una tabla de contactos, la columna \"Teléfonos\" almacena dos números separados por coma en una misma celda (ej. \"5512345678, 5587654321\"). ¿Qué forma normal se está incumpliendo?",
            opciones: [
                "A) Primera Forma Normal (1FN).",
                "B) Tercera Forma Normal (3FN).",
                "C) Forma Normal de Boyce-Codd (FNBC).",
                "D) Ninguna, ya que se permite cualquier cantidad de valores por celda."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La 1FN establece el principio de atomicidad: cada celda debe contener un solo valor indivisible.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "¿Qué condición adicional exige la Tercera Forma Normal (3FN) respecto a la Segunda Forma Normal (2FN)?",
            opciones: [
                "A) Que todas las columnas sean de tipo numérico.",
                "B) Que se eliminen las dependencias transitivas entre columnas que no son llave primaria.",
                "C) Que la tabla tenga exactamente tres columnas.",
                "D) Que no existan relaciones entre tablas."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! En 3FN ningún atributo no clave debe depender de otro atributo no clave; todos deben depender únicamente de la llave primaria.",
            retroalimentacionIncorrecta: "Inténtalo de nuevo."
        },
        {
            pregunta: "Una tabla Pedidos repite el nombre y la dirección del cliente en cada compra. ¿Qué cambio reduce esa redundancia sin perder la relación?",
            opciones: [
                "A) Guardar los datos del cliente en cada columna de producto.",
                "B) Crear Clientes con su propia llave primaria y guardar esa llave como foránea en Pedidos.",
                "C) Eliminar la llave primaria de Pedidos.",
                "D) Unir todos los pedidos en una sola celda."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Separar Clientes y relacionar Pedidos mediante una llave foránea evita repetir los datos del cliente en cada pedido.",
            retroalimentacionIncorrecta: "Separa la información del cliente en su propia tabla y conserva la relación mediante una llave."
        },
        {
            pregunta: "En Inscripciones, la llave primaria es `(estudiante_id, curso_id)`, pero `estudiante_nombre` depende solo de `estudiante_id`. ¿Qué problema de diseño se presenta?",
            opciones: [
                "A) Una dependencia parcial que se corrige al separar los datos de Estudiantes; esto incumple 2FN.",
                "B) Una dependencia transitiva que se resuelve eliminando todas las llaves.",
                "C) Una violación de 1FN porque los nombres son texto.",
                "D) Ninguna: todo atributo debe depender de una sola parte de la llave compuesta."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! Con una llave compuesta, los atributos no clave deben depender de toda la llave; `estudiante_nombre` depende solo de una parte.",
            retroalimentacionIncorrecta: "Compara el atributo con la llave compuesta completa: depende solo de `estudiante_id`, por lo que hay una dependencia parcial."
        }
    ],
    referencias: [
        {
            titulo: "Microsoft Learn. Database normalization description.",
            url: "https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description"
        },
        {
            titulo: "W3Schools. SQL PRIMARY KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_primarykey.asp"
        },
        {
            titulo: "W3Schools. SQL FOREIGN KEY Constraint.",
            url: "https://www.w3schools.com/sql/sql_foreignkey.asp"
        },
        {
            titulo: "TodoCode. Normalización en bases de datos con ejercicio (video en español).",
            url: "https://www.youtube.com/watch?v=kvt2wE-q-yY"
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Aplica las formas normales paso a paso",
        instrucciones: "Ordena las mejoras de diseño desde la Primera hasta la Tercera Forma Normal.",
        items: [
            { id: "third-normal-form", texto: "Eliminar dependencias transitivas entre atributos que no son llave (3FN)." },
            { id: "first-normal-form", texto: "Separar valores múltiples para que cada celda tenga un valor atómico (1FN)." },
            { id: "second-normal-form", texto: "Mover atributos que dependen solo de parte de una llave compuesta (2FN)." }
        ],
        respuestaCorrecta: ["first-normal-form", "second-normal-form", "third-normal-form"]
    },
    actividadInteractiva: {
        instrucciones: "Una tabla Pedidos repite nombre_cliente, correo_cliente y producto cada vez que hay una compra. Propón una separación que reduzca duplicados y permita varios productos por pedido.",
        solucion: "Separa Clientes(id_cliente PK, nombre, correo), Pedidos(id_pedido PK, fecha, cliente_id FK) y DetallePedido(id_pedido FK, producto_id FK, cantidad). Los datos del cliente se guardan una vez y el detalle resuelve los productos de cada pedido."
    }
};
