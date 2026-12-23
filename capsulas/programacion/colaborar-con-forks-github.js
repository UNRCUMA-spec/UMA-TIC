export default {
    orden: 20.3,
    vista: 'redisenada',

    titulo: "Contribuir en GitHub con forks y upstream",
    imagenPortada: "assets/images/portadas/portada-ramas-y-conflictos.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Una contribución viaja desde una rama personal hasta la revisión de un proyecto en GitHub.",
    area: "Programación y desarrollo de software",
    duracion: "7 a 9 minutos",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["Git", "GitHub", "Fork", "OpenSource", "Colaboración", "PullRequest"],
    explicacion: `GitHub permite colaborar en proyectos propios y ajenos, incluso cuando no tienes permiso para escribir en el repositorio original. Para esos casos se usa con frecuencia un fork: una copia del repositorio bajo tu cuenta de GitHub que puedes modificar y desde la que puedes proponer cambios al proyecto de origen.

<br><br><strong>Fork y clone no son lo mismo:</strong> un fork crea en GitHub una copia asociada a tu cuenta; un clone descarga un repositorio a tu computadora. Un flujo común consiste en crear primero el fork desde la página del proyecto y después clonar ese fork. En tu equipo, el remoto <code>origin</code> suele apuntar a tu fork, al cual sí puedes publicar tus ramas.

<br><strong>El remoto upstream:</strong> Para mantener tu fork alineado con el proyecto original, puedes agregar el repositorio fuente como un remoto llamado <code>upstream</code>. El nombre es una convención; lo importante es reconocer cuál remoto es tu copia y cuál corresponde al proyecto de origen. <code>git remote -v</code> permite comprobar las direcciones antes de descargar o publicar cambios.

<br><strong>Actualiza tu fork desde el proyecto original:</strong> Primero obtiene las referencias nuevas con <code>git fetch upstream</code>. Después cambia a la rama principal local, por ejemplo, <code>git switch main</code>, e integra la rama correspondiente del proyecto fuente con <code>git merge --ff-only upstream/main</code>. Usa el nombre real de la rama principal si no se llama <code>main</code>. La opción <code>--ff-only</code> evita crear una integración inesperada: si Git no puede avanzar en línea recta, detente y revisa la divergencia antes de elegir otra estrategia. Esto actualiza tu copia local; si también quieres actualizar la rama principal de tu fork en GitHub, publica el avance con <code>git push origin main</code>.

<br><strong>Prepara una contribución aislada:</strong> Una vez actualizada la rama principal, crea una rama con un nombre que explique la tarea y realiza commits enfocados. Así puedes trabajar en una propuesta sin mezclarla con otras mejoras ni cambiar directamente la rama principal de tu fork.

<br><strong>Propón el cambio desde tu fork:</strong> Publica la rama en <code>origin</code> y abre un Pull Request cuyo destino sea la rama apropiada del repositorio original. En la descripción explica el problema que resuelve, las decisiones relevantes y cómo verificaste el resultado. Si la propuesta está relacionada con un Issue, vincúlalo usando la referencia que indique el proyecto.

<br><strong>Revisión y mantenimiento:</strong> Quienes mantienen el proyecto pueden hacer preguntas, sugerir cambios o pedir comprobaciones adicionales. Lee los comentarios, responde con contexto y agrega commits a la misma rama si solicitan ajustes; la mayoría de los Pull Requests actualiza su propuesta cuando se publica más trabajo en la rama de origen. Antes de cada contribución, revisa las guías del repositorio, el formato de mensajes, las pruebas requeridas y el alcance aceptado.

<br><strong>Respeta las reglas del proyecto:</strong> Revisa el archivo README, el código de conducta, la licencia y las instrucciones de contribución antes de proponer cambios. No publiques credenciales, datos personales ni archivos de configuración privados. Si detectas un secreto en un commit, revócalo o cámbialo inmediatamente; borrar el archivo en un commit posterior no elimina automáticamente su copia del historial.

<br><strong>Un Pull Request útil:</strong> Mantén el cambio pequeño y relacionado con un objetivo, escribe una descripción verificable y evita incluir modificaciones de formato no solicitadas. Una propuesta clara facilita la revisión, reduce el tiempo de integración y deja un registro que puede servir a otras personas que encuentren el mismo problema.`,
    ejemploResuelto: {
        titulo: "Propón una corrección desde un fork",
        pasos: [
            "Crea un fork del repositorio original en GitHub y clona tu copia local.",
            "Configura upstream, descarga sus referencias y actualiza tu rama principal local desde la rama principal original.",
            "Crea una rama para una corrección concreta y realiza los cambios necesarios.",
            "Publica la rama en tu fork y abre un Pull Request hacia el repositorio original."
        ],
        codigo: 'git clone https://github.com/mi-cuenta/proyecto.git\n' +
            'cd proyecto\n' +
            'git remote add upstream https://github.com/equipo/proyecto.git\n' +
            'git remote -v\n' +
            'git fetch upstream\n' +
            'git switch main\n' +
            'git merge --ff-only upstream/main\n' +
            'git push origin main\n' +
            'git switch -c docs/aclara-instalacion\n' +
            'git add README.md\n' +
            'git commit -m "Aclara pasos de instalación"\n' +
            'git push -u origin docs/aclara-instalacion',
        resultado: "La rama principal local y, con git push origin main, también la de tu fork incorporan los cambios de upstream. La rama docs/aclara-instalacion queda publicada en origin para abrir un Pull Request hacia el repositorio original."
    },
    ideasClave: [
        "Un fork es una copia alojada en tu cuenta de GitHub; un clone es una copia local.",
        "origin suele apuntar a tu fork y upstream al repositorio fuente; verifica las URL con git remote -v.",
        "Una rama específica mantiene cada propuesta aislada y facilita su revisión.",
        "Lee las guías del proyecto y nunca incluyas secretos o información privada en una contribución."
    ],
    retoAplicacion: {
        pregunta: "Clonaste tu fork y quieres enviar una corrección a un proyecto original donde no tienes permiso de escritura. ¿A qué remoto debes publicar tu rama y desde dónde abres la propuesta?",
        respuesta: "Publica la rama en origin, que normalmente apunta a tu fork. Después, en GitHub, abre un Pull Request con tu rama como origen y la rama adecuada del repositorio original como destino. upstream sirve para consultar el proyecto fuente, no para publicar si no tienes permisos allí."
    },
    descripcionRecurso: "Contribución mediante fork: el proyecto original se copia a una cuenta, se trabaja en una rama y el cambio se propone mediante Pull Request.",
    recursoHtml: `
        <img src="assets/visuales/programacion/git-ramas-merge-imagen.jpg"
         alt="Rama de trabajo que pasa por revisión antes de integrarse en la rama principal">`,
    videoId: "yc6X1Q4j7PA",
    videoTitulo: "Cómo hacer Fork y Pull Request en GitHub | Guía práctica Open Source — Condor Coders",
    ejercicioPregunta: "En un flujo basado en forks, ¿qué remoto suele representar tu copia personal donde puedes publicar ramas?",
    opciones: [
        "A) origin",
        "B) upstream",
        "C) main",
        "D) HEAD"
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! origin suele apuntar al fork de tu cuenta. upstream se usa habitualmente para referirse al repositorio original.",
    retroalimentacionIncorrecta: "Comprueba las URL de los remotos: origin suele ser tu fork y upstream el proyecto fuente.",
    quiz: [
        {
            pregunta: "¿Cuál describe mejor la diferencia entre un fork y un clone?",
            opciones: [
                "A) Un fork crea una copia del repositorio en GitHub; un clone descarga una copia local.",
                "B) Un fork crea una rama local; un clone abre un Pull Request.",
                "C) Un fork es un commit y un clone es un archivo de configuración.",
                "D) Son dos nombres para la misma operación."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! El fork vive como copia en GitHub y el clone crea una copia local con la que puedes trabajar.",
            retroalimentacionIncorrecta: "Recuerda distinguir la copia alojada en GitHub de la copia que descargas a tu equipo."
        },
        {
            pregunta: "En tu copia local, origin apunta a tu fork. ¿Para qué configurarías el remoto upstream?",
            opciones: [
                "A) Para identificar y consultar el repositorio original del proyecto.",
                "B) Para borrar todos los commits de origin.",
                "C) Para convertir archivos en ramas.",
                "D) Para evitar tener que revisar el código."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! upstream suele señalar al proyecto fuente y permite obtener información de sus ramas.",
            retroalimentacionIncorrecta: "upstream es una forma convencional de nombrar el repositorio original del que deriva el fork."
        },
        {
            pregunta: "No tienes permiso para escribir directamente en el repositorio original. ¿Cómo compartes una propuesta?",
            opciones: [
                "A) Publicas una rama en tu fork y abres un Pull Request hacia el repositorio original.",
                "B) Publicas directamente en upstream hasta obtener permisos.",
                "C) Envías una contraseña en el README para solicitar acceso.",
                "D) Eliminas la rama principal del proyecto."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! El fork te permite publicar la rama en tu copia y proponer su integración mediante un Pull Request.",
            retroalimentacionIncorrecta: "La ruta habitual es publicar la rama en tu fork y proponerla al proyecto original mediante un Pull Request."
        },
        {
            pregunta: "¿Qué conviene hacer antes de contribuir a un repositorio que no conoces?",
            opciones: [
                "A) Leer sus instrucciones de contribución, licencia y reglas del proyecto.",
                "B) Cambiar la licencia del proyecto sin consultarlo.",
                "C) Subir todos los archivos del equipo para demostrar actividad.",
                "D) Omitir las pruebas y pedir que el equipo las escriba."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! Las guías y la licencia ayudan a preparar una contribución compatible con las reglas y expectativas del proyecto.",
            retroalimentacionIncorrecta: "Antes de proponer cambios, consulta las instrucciones y políticas publicadas por el proyecto."
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Prepara una contribución desde un fork",
        instrucciones: "Ordena el flujo desde la creación de tu copia hasta la revisión de la propuesta.",
        items: [
            { id: "pull-request", texto: "Abre un Pull Request hacia el repositorio original." },
            { id: "fork", texto: "Crea un fork del repositorio fuente." },
            { id: "publish", texto: "Publica la rama de trabajo en tu fork." },
            { id: "clone-branch", texto: "Clona tu fork y crea una rama para la tarea." },
            { id: "review", texto: "Atiende los comentarios y comprobaciones del equipo." }
        ],
        respuestaCorrecta: ["fork", "clone-branch", "publish", "pull-request", "review"]
    },
    actividadInteractiva: {
        instrucciones: "Busca un repositorio de práctica que acepte contribuciones. Lee sus instrucciones, crea un fork, clónalo y configura el repositorio fuente como upstream. En una rama independiente, realiza una corrección pequeña y prepara una descripción de Pull Request que incluya el objetivo y las comprobaciones realizadas.",
        solucion: "Comprueba origin y upstream con git remote -v. Actualiza la información con git fetch upstream, cambia a la rama principal local y usa git merge --ff-only upstream/main (sustituye main si el proyecto usa otro nombre). Si quieres que la copia alojada en tu fork también quede al día, publica esa rama con git push origin main. Después crea una rama de trabajo, realiza la corrección y publícala con git push -u origin nombre-rama; abre el Pull Request desde tu fork hacia la rama indicada por el proyecto. Verifica antes que tu cambio respete su licencia y sus reglas de contribución."
    },
    referencias: [
        {
            titulo: "GitHub Docs. Fork a repository.",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo"
        },
        {
            titulo: "GitHub Docs. Configuring a remote repository for a fork.",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/configuring-a-remote-repository-for-a-fork"
        },
        {
            titulo: "GitHub Docs. Contributing to projects.",
            url: "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project"
        },
        {
            titulo: "GitHub Docs. About pull requests.",
            url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests"
        },
        {
            titulo: "Condor Coders. Cómo hacer Fork y Pull Request en GitHub: guía práctica Open Source (video en español).",
            url: "https://www.youtube.com/watch?v=yc6X1Q4j7PA"
        }
    ]
};
