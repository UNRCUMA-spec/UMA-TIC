export default {
    orden: 20.4,
    vista: 'redisenada',

    titulo: "Resolver conflictos de merge en Git y GitHub",
    imagenPortada: "assets/images/portadas/portada-ramas-y-conflictos.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Dos ramas de Git se integran después de resolver y revisar sus cambios.",
    area: "Programación y desarrollo de software",
    duracion: "7 a 9 minutos",
    nivel: "Inicial",
    formato: "Guía paso a paso con apoyo visual y quiz",
    tags: ["Git", "GitHub", "Merge", "Conflictos", "Ramas", "PullRequest"],
    explicacion: `Un conflicto de merge aparece cuando Git no puede combinar automáticamente cambios que coinciden en una misma parte de un archivo, o cuando una rama modifica un archivo que la otra eliminó. No significa que el repositorio esté dañado: Git pausa la integración para que una persona decida cuál debe ser el resultado final. El conflicto puede surgir al ejecutar <code>git merge</code>, durante un <code>git pull</code> o al actualizar una rama asociada a un Pull Request.

<br><br><strong>1. Empieza con un estado claro:</strong> Antes de integrar ramas, guarda o confirma el trabajo local y revisa <code>git status</code>. Comprueba qué rama está activa y cuál quieres integrar. Si la integración se detiene, vuelve a ejecutar <code>git status</code>: Git identifica los archivos que necesitan resolución. No cambies de rama ni borres archivos mientras la fusión está pendiente.

<br><strong>2. Lee las marcas del conflicto:</strong> En un conflicto de contenido, Git delimita las alternativas dentro del archivo. <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</code> marca el contenido de la rama actual; <code>=======</code> separa las alternativas; y <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt; main</code> marca el contenido de la rama que se intenta integrar. El nombre puede variar. Estas marcas son instrucciones temporales para resolver el conflicto, no deben quedar en la versión final.

<br><strong>3. Decide el resultado, no solo el lado:</strong> Revisa el contexto y conserva la alternativa correcta, o combina ambas si las dos aportan algo. Consulta a quien conoce la funcionalidad si no puedes determinar la intención. Edita el archivo para que contenga código válido y elimina todas las marcas. En conflictos de eliminación y modificación, confirma con el equipo si el archivo debe conservarse o eliminarse.

<br><strong>4. Marca el archivo como resuelto:</strong> Revisa la edición con <code>git diff</code> y ejecuta las pruebas apropiadas. Cuando el archivo tenga el resultado deseado, usa <code>git add nombre-del-archivo</code>. En este contexto, <code>git add</code> indica a Git que resolviste ese conflicto; no publica el archivo en GitHub. Repite el proceso con cada archivo pendiente y confirma que <code>git status</code> ya no los muestre como no resueltos.

<br><strong>5. Completa y verifica la integración:</strong> Ejecuta <code>git diff --check</code> para buscar errores comunes de espacios y revisa los cambios preparados con <code>git diff --staged</code>. Corre las pruebas del proyecto y, cuando el resultado sea correcto, termina una fusión con <code>git merge --continue</code>. Si <code>git pull</code> estaba configurado para rebase en lugar de merge, completa ese proceso con <code>git rebase --continue</code>. Finalmente revisa <code>git status</code> y publica la rama si el flujo del equipo lo requiere.

<br><strong>Si el conflicto aparece en un Pull Request:</strong> GitHub puede ofrecer un editor web para conflictos sencillos. Si no está disponible o el cambio necesita pruebas, resuélvelo en tu copia local sobre la rama del Pull Request y publica el commit en esa misma rama. La propuesta se actualizará para que el equipo pueda revisar el resultado.

<br><strong>Evita las soluciones a ciegas:</strong> No elijas siempre “current” o “incoming” sin revisar el código y no copies ambas alternativas junto con las marcas. Si no entiendes qué resultado es correcto, pausa y pide revisión. Mantener el trabajo previo guardado y resolver un archivo a la vez reduce el riesgo de perder cambios.`,
    ejemploResuelto: {
        titulo: "Resuelve un conflicto en una fusión",
        pasos: [
            "Inicia la integración con el estado local revisado y detecta qué archivo quedó en conflicto.",
            "Abre el archivo, compara las alternativas y edítalo para conservar el resultado correcto sin marcas.",
            "Revisa las diferencias, prepara el archivo y ejecuta las comprobaciones del proyecto.",
            "Completa la fusión y confirma que el repositorio quedó en un estado limpio."
        ],
        codigo: 'git merge rama-que-quieres-integrar\n' +
            'git status\n' +
            'git add archivo.txt\n' +
            'git diff --check\n' +
            'git diff --staged\n' +
            'npm test\n' +
            'git merge --continue\n' +
            'git status',
        resultado: "Git finaliza la fusión con el contenido resuelto. Las pruebas y git status ayudan a confirmar que el resultado es correcto y que no quedan archivos pendientes."
    },
    ideasClave: [
        "Un conflicto es una decisión pendiente sobre cómo combinar cambios; no implica que el repositorio esté dañado.",
        "Las marcas del conflicto delimitan alternativas y deben desaparecer del archivo final.",
        "git add marca un archivo como resuelto; git merge --continue completa la fusión.",
        "Revisa el resultado y ejecuta pruebas antes de publicar la rama."
    ],
    retoAplicacion: {
        pregunta: "Después de editar un archivo en conflicto, git status todavía lo marca como no resuelto. ¿Qué paso suele faltar?",
        respuesta: "Después de revisar el contenido final y eliminar las marcas, ejecuta git add nombre-del-archivo para indicar que el conflicto quedó resuelto. Luego inspecciona el cambio y completa la fusión con git merge --continue."
    },
    descripcionRecurso: "Conflicto de texto con dos alternativas: se compara el contenido de ambas ramas, se elige o combina el resultado y se marca el archivo como resuelto.",
    recursoHtml: `
        <img src="assets/visuales/programacion/git-ramas-merge-imagen.jpg"
         alt="Ramas de Git que convergen después de revisar los cambios antes de completar la fusión">`,
    videoId: "ufN38CUhfVU",
    videoTitulo: "¿Cómo usar Git Merge y resolver conflictos? — Alpaca Tech",
    ejercicioPregunta: "Ya editaste un archivo en conflicto y eliminaste las marcas, pero Git aún lo muestra como no resuelto. ¿Qué haces después de revisar el resultado?",
    opciones: [
        "A) Ejecutas git add nombre-del-archivo para marcarlo como resuelto.",
        "B) Ejecutas git clone para sobrescribir la rama.",
        "C) Ejecutas git push antes de completar la fusión.",
        "D) Dejas las marcas y cambias de rama."
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! git add informa a Git que el archivo quedó resuelto y lo prepara para completar la integración.",
    retroalimentacionIncorrecta: "Tras resolver y revisar el archivo, usa git add para marcarlo como resuelto; todavía no lo publica en el remoto.",
    quiz: [
        {
            pregunta: "¿Qué indica normalmente la marca <<<<<<< HEAD dentro de un archivo en conflicto?",
            opciones: [
                "A) El inicio del contenido de la rama actual.",
                "B) El comando para publicar la rama.",
                "C) El final del archivo.",
                "D) La dirección del repositorio remoto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! HEAD representa la rama actual en esa integración; la otra alternativa aparece después de =======.",
            retroalimentacionIncorrecta: "En un conflicto, HEAD señala el lado de la rama actual; inspecciona también la otra alternativa antes de editar."
        },
        {
            pregunta: "Después de elegir o combinar el contenido correcto, ¿qué debes hacer con las marcas del conflicto?",
            opciones: [
                "A) Dejarlas para que Git pueda leerlas después.",
                "B) Quitarlas y dejar el archivo con el resultado final válido.",
                "C) Copiarlas a README.md.",
                "D) Renombrar el archivo como HEAD."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Las marcas son temporales y no deben formar parte del archivo final.",
            retroalimentacionIncorrecta: "El archivo debe contener el resultado final elegido, no las marcas que delimitaban las alternativas."
        },
        {
            pregunta: "¿Qué hace git add archivo después de resolver un conflicto?",
            opciones: [
                "A) Marca la resolución del archivo y lo prepara para completar la integración.",
                "B) Sube inmediatamente el archivo a GitHub.",
                "C) Borra todas las ramas remotas.",
                "D) Reemplaza el contenido con la versión de upstream."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! git add registra que resolviste ese archivo en el área de preparación; no lo publica en el remoto.",
            retroalimentacionIncorrecta: "git add prepara el resultado localmente e informa que el archivo quedó resuelto."
        },
        {
            pregunta: "¿Qué conviene hacer antes de publicar la rama con el conflicto resuelto?",
            opciones: [
                "A) Revisar el diff, ejecutar las pruebas y confirmar que no quedan archivos en conflicto.",
                "B) Eliminar el historial del repositorio.",
                "C) Dejar los marcadores para que el equipo elija.",
                "D) Cambiar de rama sin completar la integración."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! Revisar el resultado y ejecutar las comprobaciones ayuda a detectar errores antes de compartir el cambio.",
            retroalimentacionIncorrecta: "Verifica el diff, las pruebas y el estado del repositorio antes de publicar."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Completa una fusión con conflicto",
        instrucciones: "Ordena los pasos desde la detección del problema hasta la verificación final.",
        items: [
            { id: "detect", texto: "Revisa git status para identificar los archivos en conflicto." },
            { id: "edit", texto: "Edita el archivo, elige el resultado y elimina las marcas." },
            { id: "stage", texto: "Prepara el archivo resuelto con git add." },
            { id: "test", texto: "Revisa los cambios y ejecuta las pruebas." },
            { id: "continue", texto: "Completa la integración con git merge --continue." }
        ],
        respuestaCorrecta: ["detect", "edit", "stage", "test", "continue"]
    },
    actividadInteractiva: {
        instrucciones: "En un repositorio de práctica, provoca un conflicto en dos ramas que modifican la misma línea. Intenta integrarlas, identifica las marcas, decide un resultado final, elimina las marcas y completa la fusión después de revisar el diff y las pruebas.",
        solucion: "Usa git status para localizar el archivo. Edítalo para conservar el resultado correcto y quitar las marcas <<<<<<<, ======= y >>>>>>>. Después ejecuta git add archivo, git diff --check, las pruebas del proyecto y git merge --continue. Confirma al final con git status que no queden conflictos."
    },
    referencias: [
        {
            titulo: "Git. Basic Merge Conflicts.",
            url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Merging"
        },
        {
            titulo: "Git. git-merge documentation.",
            url: "https://git-scm.com/docs/git-merge"
        },
        {
            titulo: "GitHub Docs. Resolving a merge conflict on GitHub.",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-on-github"
        },
        {
            titulo: "GitHub Docs. Resolving a merge conflict using the command line.",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line"
        },
        {
            titulo: "Alpaca Tech. ¿Cómo usar Git Merge y resolver conflictos? (video en español).",
            url: "https://www.youtube.com/watch?v=ufN38CUhfVU"
        }
    ]
};
