export default {
    orden: 20.2,
    vista: 'redisenada',

    titulo: "Repositorios remotos: sincronizar con fetch, pull y push",
    imagenPortada: "assets/images/portadas/portada-git-github.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Un repositorio local intercambia cambios con un repositorio remoto en GitHub.",
    area: "Programación y desarrollo de software",
    duracion: "7 a 9 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Git", "GitHub", "Remotos", "Fetch", "Pull", "Push", "Sincronización"],
    explicacion: `Un repositorio remoto es otra ubicación de un repositorio Git, normalmente alojada en una plataforma como GitHub. Tu repositorio local conserva su propio historial; para colaborar, Git compara las ramas y commits locales con los del remoto. Entender qué hace cada comando evita confundir descargar referencias, integrar cambios y publicar tus propios commits.

<br><br><strong>Remotos y ramas de seguimiento:</strong> <code>git remote -v</code> muestra las direcciones configuradas. El nombre convencional <code>origin</code> suele identificar el remoto desde el que clonaste el proyecto, aunque puede haber otros. <code>git branch -vv</code> muestra la rama actual y, cuando existe, su rama remota de seguimiento. Esa relación explica qué rama consultará Git al ejecutar ciertos comandos sin indicar un destino explícito.

<br><strong>git fetch: consultar sin integrar:</strong> <code>git fetch origin</code> descarga commits y actualiza las referencias del remoto, por ejemplo, <code>origin/main</code>. No cambia por sí solo tus archivos de trabajo ni integra esos commits en tu rama local. Después puedes revisar qué llegó con <code>git log --oneline HEAD..origin/main</code> o comparar los cambios antes de decidir qué hacer.

<br><strong>git pull: obtener e integrar:</strong> <code>git pull</code> primero obtiene cambios del remoto y después intenta integrarlos en la rama actual, normalmente usando su rama de seguimiento. Por eso es importante comprobar con <code>git status -sb</code> en qué rama estás y si tienes modificaciones locales. Si no hay commits nuevos en la rama de seguimiento, pull puede informar que ya estás al día aunque otra rama remota sí tenga novedades.

<br><strong>git push: publicar commits:</strong> <code>git push</code> envía commits locales al remoto configurado. Cuando publicas por primera vez una rama, <code>git push -u origin nombre-rama</code> también establece su seguimiento; en adelante, pull y push pueden usar esa relación predeterminada. Antes de publicar, confirma con <code>git status -sb</code> que estás en la rama correcta y que los commits contienen lo esperado.

<br><strong>Interpreta el estado:</strong> “behind” indica que la rama de seguimiento tiene commits que la rama local aún no integra; “ahead” indica commits locales que todavía no se publicaron. Una rama diferente puede estar adelantada aunque tu rama actual esté sincronizada. En Git, las actualizaciones pertenecen a ramas específicas: recibir cambios de <code>origin/main</code> no integra automáticamente esos cambios en una rama de trabajo.

<br><strong>Si pull no puede avanzar:</strong> Git puede detenerse si tus cambios locales entrarían en conflicto, si la historia de la rama se dividió o si no se configuró una rama de seguimiento. Primero guarda o confirma el trabajo local, inspecciona <code>git status</code>, <code>git branch -vv</code> y los commits disponibles, y determina qué rama quieres actualizar. No uses comandos que sobrescriben el historial o descartan archivos como respuesta automática; pide orientación al equipo si el repositorio tiene una política de merge o rebase específica.

<br><strong>Una rutina segura:</strong> identifica la rama, revisa el estado, consulta el remoto y solo entonces integra o publica. Si únicamente quieres comprobar si hay novedades, usa fetch; si quieres incorporar los cambios de la rama de seguimiento a la actual y tu trabajo está preparado, usa pull. Mantener claro el destino de cada operación previene integrar cambios de una rama equivocada.`,
    ejemploResuelto: {
        titulo: "Comprueba si tu rama tiene novedades remotas",
        pasos: [
            "Confirma qué rama está activa y si hay cambios locales que debas conservar.",
            "Verifica qué dirección corresponde al remoto origin.",
            "Actualiza las referencias remotas sin integrar cambios todavía.",
            "Compara tu rama actual con su rama de seguimiento antes de decidir si corresponde hacer pull."
        ],
        codigo: 'git status -sb\n' +
            'git remote -v\n' +
            'git fetch origin\n' +
            'git branch -vv\n' +
            'git log --oneline HEAD..@{upstream}',
        resultado: "fetch actualiza la información remota sin cambiar tus archivos. Si la comparación no muestra commits, la rama de seguimiento no tiene commits nuevos para tu rama actual; comprueba si las novedades están en otra rama."
    },
    ideasClave: [
        "git fetch actualiza la información remota, pero no integra cambios en tu rama ni modifica tus archivos.",
        "git pull integra los cambios de la rama de seguimiento de la rama actual.",
        "git push publica commits locales; verifica la rama y el remoto antes de enviarlos.",
        "Una rama puede estar al día aunque otra rama del mismo remoto tenga novedades."
    ],
    retoAplicacion: {
        pregunta: "Hiciste fetch y no ves los cambios que esperabas en tu carpeta. ¿Qué debes comprobar antes de volver a ejecutar pull?",
        respuesta: "fetch actualiza las referencias remotas, pero no integra sus commits en los archivos actuales. Comprueba con git status -sb y git branch -vv cuál es tu rama y qué rama remota sigue. Si los commits están en origin/main pero trabajas en otra rama, decide con el equipo si debes cambiar a main o integrar main en tu rama de trabajo."
    },
    descripcionRecurso: "Flujo de sincronización: fetch actualiza referencias, pull integra cambios remotos y push publica commits locales.",
    recursoHtml: `
        <img src="assets/visuales/programacion/flujo-git-github.png"
         alt="Flujo local y remoto de Git entre el área de trabajo, el commit y GitHub">`,
    videoId: "cD6uilhy-Yc",
    videoTitulo: "git clone, push, fetch y pull: trabajar con un repositorio remoto — EduShinpo Tech Videos",
    ejercicioPregunta: "¿Qué comando actualiza las referencias de origin sin integrar esos cambios en tu rama actual?",
    opciones: [
        "A) git fetch origin",
        "B) git pull origin",
        "C) git push origin",
        "D) git commit"
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! git fetch obtiene referencias y commits del remoto, pero no integra cambios en tu rama ni modifica tus archivos de trabajo.",
    retroalimentacionIncorrecta: "fetch consulta y actualiza las referencias remotas; pull además intenta integrar los cambios en la rama actual.",
    quiz: [
        {
            pregunta: "Quieres consultar si origin tiene commits nuevos sin modificar tu rama actual. ¿Qué comando corresponde?",
            opciones: [
                "A) git fetch origin",
                "B) git merge origin/main",
                "C) git push origin",
                "D) git restore ."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! fetch obtiene información remota sin integrarla automáticamente en la rama actual.",
            retroalimentacionIncorrecta: "Elige la operación que descarga referencias sin hacer merge o rebase."
        },
        {
            pregunta: "Ejecutas git pull y Git informa que la rama actual ya está al día, pero sabes que main remoto tiene commits recientes. ¿Qué explicación es más probable?",
            opciones: [
                "A) pull comprobó la rama de seguimiento de tu rama actual, que puede ser distinta de origin/main.",
                "B) GitHub borró tus archivos automáticamente.",
                "C) git pull solo envía commits al remoto.",
                "D) Git no admite múltiples ramas."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! pull actúa sobre la rama de seguimiento configurada para la rama actual; las novedades de otra rama no se integran automáticamente.",
            retroalimentacionIncorrecta: "Comprueba qué rama está activa y cuál es su upstream con git status -sb y git branch -vv."
        },
        {
            pregunta: "Tienes una nueva rama local y quieres publicarla por primera vez estableciendo su seguimiento con origin. ¿Qué comando resulta apropiado?",
            opciones: [
                "A) git push -u origin nombre-rama",
                "B) git fetch -u nombre-rama",
                "C) git clone origin nombre-rama",
                "D) git status -u origin"
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! -u establece la rama remota de seguimiento mientras publicas la rama local.",
            retroalimentacionIncorrecta: "Para publicar la rama y configurar su seguimiento usa git push -u origin nombre-rama."
        },
        {
            pregunta: "¿Qué significa que una rama local aparezca como “ahead” respecto de su rama remota?",
            opciones: [
                "A) La rama local contiene commits que todavía no se han publicado en esa rama remota.",
                "B) El remoto contiene cambios que ya se integraron localmente.",
                "C) El repositorio dejó de tener historial.",
                "D) Git está descargando archivos sin conexión."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! ahead indica que hay commits locales pendientes de publicar en la rama remota de seguimiento.",
            retroalimentacionIncorrecta: "ahead describe commits que están en la rama local, pero no en su rama remota de seguimiento."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Revisa una posible actualización remota",
        instrucciones: "Ordena los pasos para identificar la rama actual, consultar origin e inspeccionar los commits remotos antes de integrarlos.",
        items: [
            { id: "compare", texto: "Compara los commits de la rama actual con su upstream." },
            { id: "status", texto: "Revisa la rama activa y los cambios locales." },
            { id: "fetch", texto: "Obtén las referencias remotas con git fetch." },
            { id: "remote", texto: "Comprueba la dirección del remoto configurado." }
        ],
        respuestaCorrecta: ["status", "remote", "fetch", "compare"]
    },
    actividadInteractiva: {
        instrucciones: "En un repositorio de práctica compartido, consulta la rama activa y los remotos. Actualiza la información con fetch y examina si su rama de seguimiento tiene commits que tu rama todavía no contiene. No integres cambios sin confirmar cuál es el destino correcto.",
        solucion: "Usa git status -sb, git remote -v y git branch -vv. Ejecuta git fetch origin y revisa los commits pendientes con git log --oneline HEAD..@{upstream}. Si el repositorio no tiene upstream configurado, identifica primero la rama remota correcta con el equipo."
    },
    referencias: [
        {
            titulo: "Git. git-fetch documentation.",
            url: "https://git-scm.com/docs/git-fetch"
        },
        {
            titulo: "Git. git-pull documentation.",
            url: "https://git-scm.com/docs/git-pull"
        },
        {
            titulo: "Git. git-push documentation.",
            url: "https://git-scm.com/docs/git-push"
        },
        {
            titulo: "GitHub Docs. About remote repositories.",
            url: "https://docs.github.com/en/get-started/git-basics/about-remote-repositories"
        },
        {
            titulo: "EduShinpo Tech Videos. git clone, push, fetch y pull: trabajar con un repositorio remoto (video en español).",
            url: "https://www.youtube.com/watch?v=cD6uilhy-Yc"
        }
    ]
};
