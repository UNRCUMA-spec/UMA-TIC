export default {
    orden: 19,
    vista: 'redisenada',

    id: 20,
    titulo: "Git y GitHub: Control de Versiones",
    imagenPortada: "assets/images/portadas/portada-git-github.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Historial de commits en un repositorio local de Git que se envía a un repositorio remoto en GitHub.",
    area: "Programación y desarrollo de software",
    duracion: "5 a 7 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Git", "GitHub", "ControlDeVersiones", "TrabajoColaborativo", "Repositorios"],
    explicacion: `Cuando un proyecto cambia con el tiempo, es importante saber qué se modificó, cuándo y por quién, y poder recuperar una versión anterior. Git registra ese historial y ayuda a que varias personas trabajen sin tener que intercambiar copias manuales de todos los archivos.

<br><br>Aunque suelen confundirse, Git y GitHub cumplen funciones complementarias en el ciclo de vida del desarrollo de software:

<br><strong>¿Qué es Git?</strong> Es un sistema de control de versiones distribuido que se instala en tu computadora. Un repositorio Git contiene los archivos del proyecto y su historial de commits. Cada commit registra una versión y un mensaje que resume los cambios; el historial se guarda localmente y no requiere conexión a GitHub.

<br><strong>¿Qué es GitHub?</strong> Es una plataforma en la nube que aloja repositorios Git remotos. Permite compartir el proyecto, revisar contribuciones mediante Pull Requests, informar problemas y coordinar el trabajo; GitHub no reemplaza a Git, sino que ofrece servicios alrededor de los repositorios.

<br><strong>Flujo básico de trabajo:</strong> Primero editas archivos en tu carpeta de trabajo. <code>git status</code> muestra qué cambió; <code>git add archivo</code> selecciona los cambios para el siguiente commit; <code>git commit -m "mensaje"</code> guarda esa selección en el historial local; y <code>git push</code> envía los commits a un repositorio remoto, por ejemplo, en GitHub. <code>git add</code> por sí solo no guarda un commit ni sube archivos a la nube.

<br><strong>Obtener cambios y colaborar:</strong> <code>git clone URL</code> crea una copia local de un repositorio remoto. Después, <code>git pull</code> trae e integra cambios del remoto en la rama actual. Antes de trabajar en equipo conviene actualizar la rama y revisar el estado para no confundir cambios locales con los recibidos.

<br><strong>Ramificaciones (branches):</strong> Una rama es una línea de trabajo independiente. Puedes crear una para una mejora, hacer commits allí y, cuando esté lista, integrarla a la rama principal. Esto reduce el riesgo de modificar directamente una versión estable. Los commits, ramas y mensajes claros también facilitan revisar o deshacer cambios de manera controlada.`,
    ejemploResuelto: {
        titulo: "Publica un cambio de README en GitHub",
        pasos: [
            "Desde la carpeta del repositorio, revisa qué archivos cambiaron y confirma que estás en la rama que quieres publicar.",
            "Agrega solo README.md al área de preparación.",
            "Crea un commit con un mensaje breve y descriptivo.",
            "Envía el commit a la misma rama del remoto."
        ],
        codigo: 'git status\n' +
            'git add README.md\n' +
            'git commit -m "Actualiza README"\n' +
            'git push origin mi-rama',
        resultado: "El commit queda guardado en el historial local y git push lo comparte en la rama mi-rama del remoto origin. Cambia ese nombre si tu rama tiene otro nombre."
    },
    ideasClave: [
        "Git registra versiones en el repositorio local; GitHub aloja una copia remota para colaborar.",
        "git add prepara cambios, git commit los guarda localmente y git push los publica en el remoto.",
        "Las ramas aíslan el trabajo para no modificar directamente la versión principal."
    ],
    retoAplicacion: {
        pregunta: "Creaste un commit, pero tu equipo todavía no lo ve en GitHub. ¿Qué parte del flujo falta y qué revisarías antes?",
        respuesta: "El commit solo se guardó localmente. Revisa la rama actual y el remoto con git status y git remote -v; después publica esa rama con git push."
    },
    descripcionRecurso: "Flujo de un archivo desde el directorio de trabajo, al área de preparación, al repositorio local y finalmente al remoto de GitHub.",
    recursoHtml: `
        <img src="assets/visuales/programacion/flujo-git-github.png"
         alt="Flujo de trabajo de Git: directorio, área de preparación, commit local y repositorio remoto">`,
    videoId: "jGehuhFhtnE",
    videoTitulo: "¿Qué es Git y cómo funciona? — EDteam",
    ejercicioPregunta: "Guardaste tus cambios con git commit y quieres compartirlos en GitHub. ¿Qué comando debes usar?",
    opciones: [
        "A) git clone",
        "B) git pull",
        "C) git push",
        "D) git init"
    ],
    respuestaCorrecta: 2,
    retroalimentacionCorrecta: "¡Correcto! git push envía los commits locales al repositorio remoto para compartirlos con el equipo.",
    retroalimentacionIncorrecta: "git clone descarga un repositorio y git pull recibe cambios; para enviar tus commits usa git push.",
    quiz: [
        {
            pregunta: "Guardaste tus cambios con git commit y quieres compartirlos en GitHub. ¿Qué comando debes usar?",
            opciones: [
                "A) git clone",
                "B) git pull",
                "C) git push",
                "D) git init"
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! git push envía los commits locales al repositorio remoto para compartirlos con el equipo.",
            retroalimentacionIncorrecta: "git clone descarga un repositorio y git pull recibe cambios; para enviar tus commits usa git push."
        },
        {
            pregunta: "¿Cuál es la diferencia principal entre Git y GitHub?",
            opciones: [
                "A) Git es una plataforma web y GitHub es un editor de código.",
                "B) Git controla versiones localmente y GitHub aloja repositorios Git para colaborar en la nube.",
                "C) Git y GitHub son dos nombres del mismo comando.",
                "D) GitHub reemplaza la necesidad de guardar cambios con Git."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Git registra el historial de versiones; GitHub aloja repositorios Git y facilita la colaboración remota.",
            retroalimentacionIncorrecta: "Recuerda: Git es el sistema de control de versiones; GitHub es una plataforma que hospeda repositorios."
        },
        {
            pregunta: "¿Qué hace git add README.md antes de crear un commit?",
            opciones: [
                "A) Prepara el archivo para incluirlo en el siguiente commit.",
                "B) Envía el archivo directamente a GitHub.",
                "C) Borra el historial del repositorio.",
                "D) Descarga la última versión del repositorio remoto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! git add coloca los cambios seleccionados en el área de preparación para el siguiente commit.",
            retroalimentacionIncorrecta: "git add prepara cambios localmente; no los envía al remoto ni los confirma por sí solo."
        },
        {
            pregunta: "Después de preparar los cambios con git add, ¿qué comando guarda una nueva versión en el historial local?",
            opciones: [
                "A) git push",
                "B) git commit",
                "C) git clone",
                "D) git fetch"
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! git commit registra los cambios preparados en el historial local.",
            retroalimentacionIncorrecta: "El comando que crea una entrada en el historial local es git commit."
        },
        {
            pregunta: "Quieres desarrollar una mejora sin alterar directamente la rama principal. ¿Qué recurso de Git te ayuda?",
            opciones: [
                "A) El archivo README.",
                "B) Una rama (branch) independiente.",
                "C) El comando git push --force.",
                "D) Una copia del historial en un documento de texto."
            ],
            respuestaCorrecta: 1,
            retroalimentacionCorrecta: "¡Correcto! Una rama permite trabajar de forma aislada y después integrar los cambios cuando estén listos.",
            retroalimentacionIncorrecta: "Crea una rama para trabajar en la mejora sin modificar directamente la rama principal."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Ordena el flujo básico de Git",
        instrucciones: "Acomoda los pasos para revisar cambios, guardarlos localmente y compartirlos en GitHub.",
        items: [
            { id: "push", texto: "Envía el commit al remoto con git push." },
            { id: "status", texto: "Revisa los cambios con git status." },
            { id: "commit", texto: "Guarda una versión local con git commit." },
            { id: "add", texto: "Prepara los archivos con git add." }
        ],
        respuestaCorrecta: ["status", "add", "commit", "push"]
    },
    actividadInteractiva: {
        instrucciones: "En un repositorio de práctica que ya tenga un remoto configurado, cambia una línea del README. Revisa el estado, prepara solo ese archivo, crea un commit y compártelo con el equipo.",
        solucion: "Ejecuta git status, git add README.md y git commit -m \"Update README\". Para compartir el commit, usa git push origin main si estás trabajando en main; si estás en otra rama, reemplaza main por su nombre."
    },
    referencias: [
        {
            titulo: "W3Schools. Git Tutorial.",
            url: "https://www.w3schools.com/git/"
        },
        {
            titulo: "Git. Getting Started - About Version Control.",
            url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control"
        },
        {
            titulo: "EDteam. ¿Qué es Git y cómo funciona? (video en español).",
            url: "https://www.youtube.com/watch?v=jGehuhFhtnE"
        }
    ]
};
