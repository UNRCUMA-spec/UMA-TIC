export default {
    orden: 20.1,
    vista: 'redisenada',

    titulo: "Commits e historial: entender cada cambio en Git",
    imagenPortada: "assets/images/portadas/portada-git-github.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Historial de versiones de un proyecto registrado con Git.",
    area: "Programación y desarrollo de software",
    duracion: "6 a 8 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Git", "Commits", "Historial", "Versiones", "ControlDeVersiones"],
    explicacion: `El valor de Git no consiste solamente en guardar archivos, sino en conservar un historial comprensible de cómo evolucionó un proyecto. Cada commit registra una selección concreta de cambios y permite entender su intención, compararla con versiones anteriores y compartirla con otras personas. Un historial claro ayuda a investigar errores, revisar aportes y recuperar trabajo sin depender de copias llamadas “final”, “final2” o “ahora sí final”.

<br><br><strong>Revisa antes de guardar:</strong> <code>git status</code> resume el estado de la carpeta: muestra los archivos modificados, los preparados y los que aún no están bajo seguimiento. <code>git diff</code> enseña las diferencias que todavía no has preparado; después de <code>git add</code>, <code>git diff --staged</code> permite revisar exactamente lo que entrará en el siguiente commit. Leer estas diferencias antes de confirmar ayuda a detectar archivos innecesarios, cambios incompletos o datos que no debían incluirse.

<br><strong>Un commit bien delimitado:</strong> <code>git add archivo</code> prepara un archivo específico, mientras que <code>git add -p</code> permite seleccionar partes de los cambios de forma interactiva. Luego, <code>git commit -m "Corrige validación del correo"</code> guarda la selección en el historial local. Es preferible que cada commit resuelva un propósito reconocible; así se vuelve más fácil revisarlo, probarlo o revertirlo sin afectar cambios ajenos.

<br><strong>Mensajes que explican la intención:</strong> Un buen mensaje empieza con una acción concreta y describe el resultado, por ejemplo, “Agrega búsqueda por título”. Evita mensajes vacíos como “cambios”, “avance” o “arreglos”, porque no ayudan a entender el historial semanas después. El detalle técnico puede quedar en el cuerpo del commit cuando la decisión no se explica en una sola línea.

<br><strong>Consulta el historial:</strong> <code>git log --oneline</code> resume los commits recientes; <code>git show ID</code> muestra los archivos y diferencias de un commit específico. El historial es una secuencia de instantáneas relacionadas, no una copia de seguridad automática de archivos que nunca agregaste. Si un archivo está sin seguimiento, confirma que realmente necesites incluirlo antes de preparar el commit.

<br><strong>Deshacer con cuidado:</strong> Si preparaste un archivo por error, <code>git restore --staged archivo</code> lo quita del área de preparación sin borrar sus cambios locales. Si modificaste un archivo y quieres descartar esas modificaciones, <code>git restore archivo</code> puede hacerlo; primero inspecciona <code>git diff</code>, porque esa operación elimina los cambios no confirmados de ese archivo. Para deshacer un cambio que ya se compartió, <code>git revert ID</code> crea un commit nuevo que invierte el anterior, conservando el historial compartido.

<br><strong>Guardar trabajo temporal:</strong> <code>git stash</code> guarda temporalmente cambios locales para permitir otra tarea sin crear un commit todavía. Después puedes recuperarlos con <code>git stash pop</code>. El stash es una pausa temporal, no sustituye a un commit ni a una copia de seguridad permanente; antes de limpiar una entrada, verifica que los cambios que contiene ya estén recuperados o guardados.`,
    ejemploResuelto: {
        titulo: "Crea un commit claro y revisable",
        pasos: [
            "Consulta el estado para identificar los archivos modificados y los que aún no están bajo seguimiento.",
            "Revisa las diferencias antes de preparar el cambio.",
            "Agrega únicamente el archivo que corresponde a esta tarea.",
            "Vuelve a revisar lo preparado y crea un commit con un mensaje que indique el propósito."
        ],
        codigo: 'git status\n' +
            'git diff\n' +
            'git add src/busqueda.js\n' +
            'git diff --staged\n' +
            'git commit -m "Agrega búsqueda por título"',
        resultado: "El commit registra solo los cambios preparados en src/busqueda.js. El mensaje permite reconocer el objetivo del cambio al consultar el historial."
    },
    ideasClave: [
        "git status y git diff ayudan a revisar qué cambios existen y cuáles se guardarán.",
        "Un commit enfocado y con mensaje descriptivo hace que el historial sea útil para el equipo.",
        "git restore puede descartar cambios locales; revisa las diferencias antes de usarlo.",
        "git revert es una forma de invertir un commit compartido sin reescribir el historial."
    ],
    retoAplicacion: {
        pregunta: "Preparaste dos archivos con git add, pero solo uno pertenece a la tarea que quieres confirmar. ¿Cómo puedes revisar y corregir la selección sin perder los cambios del otro archivo?",
        respuesta: "Ejecuta git diff --staged para comprobar qué está preparado y usa git restore --staged archivo-ajeno para quitar el archivo que no corresponde del área de preparación. Sus cambios locales permanecen; después revisa nuevamente antes de crear el commit."
    },
    descripcionRecurso: "Etapas de un cambio en Git: revisar diferencias, preparar archivos seleccionados y registrar un commit local.",
    recursoHtml: `
        <img src="assets/visuales/programacion/flujo-git-github.png"
         alt="Flujo de Git desde los archivos modificados hasta el área de preparación y el commit local">`,
    videoId: "h8FrNLDjmgc",
    videoTitulo: "Curso de Git | Cómo Ver el Historial de Cambios (Commits) con git log — TheHarryCode",
    ejercicioPregunta: "¿Qué comando permite revisar las diferencias que ya están preparadas para el siguiente commit?",
    opciones: [
        "A) git diff --staged",
        "B) git clone",
        "C) git push",
        "D) git init"
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! git diff --staged muestra los cambios que ya seleccionaste con git add y que se incluirán en el siguiente commit.",
    retroalimentacionIncorrecta: "git diff --staged compara el área de preparación con el último commit; git diff, sin esa opción, muestra cambios aún no preparados.",
    quiz: [
        {
            pregunta: "Quieres inspeccionar los cambios preparados antes de guardarlos en el historial. ¿Qué comando usas?",
            opciones: [
                "A) git diff --staged",
                "B) git remote -v",
                "C) git clone",
                "D) git switch"
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La opción --staged muestra las diferencias seleccionadas para el siguiente commit.",
            retroalimentacionIncorrecta: "Busca el comando que presenta las diferencias del área de preparación."
        },
        {
            pregunta: "¿Qué característica hace que un commit sea más fácil de revisar?",
            opciones: [
                "A) Incluir cambios de tareas distintas para reducir la cantidad de commits.",
                "B) Usar un mensaje genérico para que sirva en cualquier proyecto.",
                "C) Agrupar un propósito claro y describirlo con un mensaje específico.",
                "D) Subirlo directamente con git push sin revisar los archivos."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! Un commit enfocado y con un mensaje útil comunica su intención y limita el alcance de una revisión.",
            retroalimentacionIncorrecta: "Un buen commit tiene un propósito reconocible y un mensaje que lo explica."
        },
        {
            pregunta: "Agregaste un archivo al área de preparación por error, pero quieres conservar sus modificaciones locales. ¿Qué haces?",
            opciones: [
                "A) Ejecutas git restore --staged archivo.",
                "B) Ejecutas git restore archivo, que siempre conserva el contenido.",
                "C) Borras el repositorio y lo clonas de nuevo.",
                "D) Ejecutas git push."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! git restore --staged quita el archivo de la selección del próximo commit sin descartar sus cambios locales.",
            retroalimentacionIncorrecta: "Usa la opción --staged para retirar un archivo del área de preparación y mantener sus modificaciones."
        },
        {
            pregunta: "Un commit incorrecto ya se compartió con el equipo y necesitas crear un cambio que lo invierta sin reescribir el historial. ¿Qué opción corresponde?",
            opciones: [
                "A) git revert ID",
                "B) git clone ID",
                "C) git status ID",
                "D) git add ID"
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! git revert crea un nuevo commit que invierte los cambios indicados y conserva el historial compartido.",
            retroalimentacionIncorrecta: "Para invertir de forma explícita un cambio ya compartido, Git ofrece git revert."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Prepara un commit revisable",
        instrucciones: "Ordena los pasos para comprobar los cambios, seleccionar lo necesario y guardarlo en el historial.",
        items: [
            { id: "commit", texto: "Crea un commit con un mensaje descriptivo." },
            { id: "status", texto: "Revisa el estado del repositorio." },
            { id: "stage", texto: "Prepara únicamente los archivos de la tarea." },
            { id: "inspect", texto: "Inspecciona las diferencias preparadas." }
        ],
        respuestaCorrecta: ["status", "stage", "inspect", "commit"]
    },
    actividadInteractiva: {
        instrucciones: "En un repositorio de práctica, modifica una línea del README, revisa las diferencias y crea un commit que contenga solamente ese archivo. Después consulta el historial reciente.",
        solucion: "Ejecuta git status y git diff; prepara README.md con git add README.md; comprueba el contenido con git diff --staged; crea el commit con git commit -m \"Aclara el objetivo del proyecto\" y verifica el resultado con git log --oneline."
    },
    referencias: [
        {
            titulo: "Git. Pro Git Book: Recording Changes to the Repository.",
            url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
        },
        {
            titulo: "Git. Pro Git Book: Viewing the Commit History.",
            url: "https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History"
        },
        {
            titulo: "Git. git-restore documentation.",
            url: "https://git-scm.com/docs/git-restore"
        },
        {
            titulo: "Git. git-revert documentation.",
            url: "https://git-scm.com/docs/git-revert"
        },
        {
            titulo: "TheHarryCode. Curso de Git: Cómo ver el historial de cambios (commits) con git log (video en español).",
            url: "https://www.youtube.com/watch?v=h8FrNLDjmgc"
        }
    ]
};
