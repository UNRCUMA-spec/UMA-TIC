export default {
    orden: 20,
    vista: 'redisenada',

    id: 10,
    titulo: "Colaboración y herramientas avanzadas de Git y GitHub",
    imagenPortada: "assets/images/portadas/portada-ramas-y-conflictos.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Rama de trabajo de Git que pasa por un pull request y una revisión antes de integrarse a main.",
    area: "Programación y desarrollo de software",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Git", "GitHub", "ControlDeVersiones", "TrabajoColaborativo", "Repositorios"],
    explicacion: `Cuando varias personas contribuyen al mismo repositorio, conviene aislar cada mejora, publicarla para revisión e integrarla solo después de comprobarla. Git aporta las operaciones de historial y ramas; GitHub añade herramientas web para compartir y revisar esas contribuciones.

<br><br>Para colaborar efectivamente en proyectos de software reales, es necesario utilizar herramientas más avanzadas de control de versiones:

<br><strong>Clonación (git clone):</strong> <code>git clone URL</code> descarga el repositorio y su historial a tu equipo, y configura el remoto de origen normalmente con el nombre <code>origin</code>. Así puedes consultar ramas y sincronizar cambios con el proyecto compartido.

<br><strong>Ramas (branches):</strong> Son líneas de desarrollo independientes que apuntan a commits. Usa <code>git switch -c feature/busqueda</code> para crear una rama y cambiarte a ella, o <code>git switch nombre-rama</code> para cambiar a una existente. Al trabajar en una rama de función, los commits no modifican directamente <code>main</code>.

<br><strong>Publicación y fusión:</strong> Después de guardar commits en la rama, <code>git push -u origin feature/busqueda</code> la publica en el remoto y establece su seguimiento. <code>git merge</code> integra los cambios de una rama en otra. Si dos cambios incompatibles afectan la misma parte de un archivo, puede surgir un conflicto: hay que revisar las versiones, resolverlo, probar el resultado y completar la fusión.

<br><strong>Pull Requests (PR):</strong> En GitHub, un Pull Request propone integrar una rama en otra, por ejemplo, una rama de función en <code>main</code>. El equipo puede revisar diferencias, comentar, solicitar ajustes y ejecutar comprobaciones automáticas. Un PR no es lo mismo que <code>git merge</code>: es el espacio de colaboración y revisión previo a la integración.

<br><strong>El archivo .gitignore:</strong> Contiene patrones de archivos o carpetas que Git debe ignorar cuando todavía no están bajo seguimiento, como dependencias generadas o configuraciones locales. Agregar un archivo a <code>.gitignore</code> no borra una copia que ya está versionada ni elimina su historial. Nunca guardes contraseñas, tokens o claves privadas en el repositorio; si un secreto se publicó, revócalo o cámbialo de inmediato y sigue el procedimiento de limpieza del repositorio indicado por el equipo.`,
    ejemploResuelto: {
        titulo: "Prepara una mejora para revisión",
        pasos: [
            "Crea una rama para trabajar sin modificar directamente main.",
            "Edita el archivo de la función y revisa el estado para confirmar qué vas a incluir.",
            "Prepara solo el archivo necesario, crea un commit y publica la rama.",
            "Abre un Pull Request hacia main, atiende los comentarios y fusiona el cambio cuando esté aprobado."
        ],
        codigo: 'git switch -c feature/busqueda\n' +
            'git status\n' +
            'git add src/busqueda.py\n' +
            'git commit -m "Agrega búsqueda"\n' +
            'git push -u origin feature/busqueda',
        resultado: "La rama remota queda disponible para crear un Pull Request. GitHub muestra los cambios para revisarlos antes de integrarlos; la revisión no sustituye las pruebas del proyecto."
    },
    ideasClave: [
        "Una rama permite desarrollar una función aislada de main.",
        "El Pull Request sirve para revisar, comentar y aprobar cambios antes de fusionarlos.",
        ".gitignore evita agregar archivos no rastreados, pero no elimina secretos ya publicados."
    ],
    retoAplicacion: {
        pregunta: "Descubres que una clave privada ya se incluyó en un commit. ¿Basta con agregar el archivo a .gitignore?",
        respuesta: "No. Debes revocar o cambiar la clave de inmediato; .gitignore no borra commits anteriores. Después sigue el proceso del equipo para retirar el secreto del historial y verifica que no haya sido reutilizado."
    },
    descripcionRecurso: "Diagrama de una rama feature que parte de main, recibe commits y se propone mediante Pull Request antes de integrar los cambios.",
    recursoHtml: `
        <img src="assets/visuales/programacion/git-ramas-merge-imagen.jpg"
         alt="Diagrama de una rama de función y sus commits antes de la revisión y fusión en Git">`,
    videoId: "dSE-9ThG320",
    videoTitulo: "Git Flow Explicado Fácil: Ramas, Pull Request y Merge — ryudevcode",
    ejercicioPregunta: "Estás a punto de subir tu código a GitHub, pero te das cuenta de que hay un archivo con contraseñas locales que no debe hacerse público. ¿Qué elemento de Git debes utilizar para evitar que este archivo se suba al repositorio remoto?",
    opciones: [
        "A) Crear una nueva rama con git branch.",
        "B) Eliminar el archivo permanentemente de tu computadora.",
        "C) Registrar el nombre del archivo dentro de .gitignore.",
        "D) Usar el comando git clone."
    ],
    respuestaCorrecta: 2,
    retroalimentacionCorrecta: "¡Correcto! La opción C es correcta porque .gitignore le indica a Git qué archivos debe excluir del control de versiones. Esto evita que se agreguen archivos locales o privados por accidente, siempre que Git aún no los esté siguiendo. Nunca guardes contraseñas en el repositorio.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo.",
    quiz: [
        {
            pregunta: "Antes de compartir un repositorio, detectas que `config.local` contiene datos privados y todavía no está bajo seguimiento de Git. ¿Qué haces para excluirlo?",
            opciones: [
                "A) Añadir `config.local` a `.gitignore` antes de agregarlo al repositorio.",
                "B) Crear una rama con el mismo nombre que el archivo.",
                "C) Ejecutar `git clone` sobre el repositorio.",
                "D) Renombrar el archivo después de subirlo."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! `.gitignore` evita que Git agregue archivos no rastreados que coincidan con sus reglas. No elimina archivos que ya estén en el historial.",
            retroalimentacionIncorrecta: "Usa `.gitignore` antes de agregar el archivo. Si ya fue rastreado, ignorarlo no lo quita del historial."
        },
        {
            pregunta: "Vas a desarrollar una función nueva sin modificar `main`. ¿Qué comando crea y cambia a una rama independiente llamada `feature/busqueda`?",
            opciones: [
                "A) `git pull feature/busqueda`",
                "B) `git switch -c feature/busqueda`",
                "C) `git init feature/busqueda`",
                "D) `git merge main`"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! `git switch -c` crea la rama y te cambia a ella para trabajar de forma aislada.",
            retroalimentacionIncorrecta: "Elige el comando que crea una rama nueva y cambia a ella."
        },
        {
            pregunta: "Terminaste la rama `feature/busqueda` y quieres que el equipo revise tus commits antes de integrarlos a `main`. ¿Qué flujo corresponde?",
            opciones: [
                "A) Borrar la rama antes de compartirla.",
                "B) Ejecutar `git init` y reemplazar el repositorio remoto.",
                "C) Enviar la rama al remoto con `git push` y abrir un Pull Request en GitHub.",
                "D) Ejecutar `git clone` sobre tu copia local."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! El push publica la rama y el Pull Request permite revisar los cambios antes de fusionarlos.",
            retroalimentacionIncorrecta: "Primero publica tu rama en el remoto; después abre el Pull Request para revisión."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Prepara una contribución para revisión",
        instrucciones: "Ordena las acciones para desarrollar una mejora en una rama y proponerla al equipo sin modificar main directamente.",
        items: [
            { id: "pull-request", texto: "Abre un Pull Request hacia main." },
            { id: "create-branch", texto: "Crea y cambia a una rama feature/busqueda." },
            { id: "push-branch", texto: "Publica la rama con git push." },
            { id: "review", texto: "El equipo revisa el cambio y solicita ajustes si hacen falta." },
            { id: "edit-commit", texto: "Modifica el proyecto y guarda un commit." },
            { id: "merge", texto: "Integra los cambios aprobados mediante merge." }
        ],
        respuestaCorrecta: ["create-branch", "edit-commit", "push-branch", "pull-request", "review", "merge"]
    },
    actividadInteractiva: {
        instrucciones: "En un repositorio de práctica, crea una rama feature/busqueda, modifica el README, guarda un commit y prepara el cambio para revisión. No incluyas archivos privados.",
        solucion: "Prueba el comando git switch -c feature/busqueda, realiza el cambio, ejecuta git add README.md y git commit -m \"Add search feature\". Luego publica la rama con git push -u origin feature/busqueda y abre un Pull Request hacia main."
    },
    referencias: [
        {
            titulo: "W3Schools. Git Tutorial.",
            url: "https://www.w3schools.com/git/"
        },
        {
            titulo: "W3Schools. Git Branches.",
            url: "https://www.w3schools.com/git/git_branch.asp"
        },
        {
            titulo: "GitHub Docs. About pull requests.",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
        },
        {
            titulo: "ryudevcode. Git Flow Explicado Fácil: Ramas, Pull Request y Merge (video en español).",
            url: "https://www.youtube.com/watch?v=dSE-9ThG320"
        }
    ]
};
