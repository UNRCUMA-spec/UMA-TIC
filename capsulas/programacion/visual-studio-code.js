export default {
    orden: 16,
    vista: 'redisenada',

    id: 8,
    titulo: "¿Qué es Visual Studio Code?",
    imagenPortada: "assets/images/portadas/portada-visual-studio-code.svg",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Editor de Visual Studio Code con explorador de archivos, código Python y terminal integrada.",
    area: "Programación y desarrollo de software",
    duracion: "5 min",
    nivel: "Inicial",
    formato: "Lectura breve con apoyo visual y quiz",
    tags: ["VSCode", "Programacion", "EditorDeCodigo", "Extensiones",           "DesarrolloSoftware"],
    explicacion: `Visual Studio Code (VS Code) es un editor de código gratuito y multiplataforma de Microsoft, disponible para Windows, macOS y Linux. A diferencia de un entorno que incluye obligatoriamente todas las herramientas de compilación, VS Code se amplía con extensiones y con las herramientas instaladas para cada lenguaje. Por eso puede usarse en proyectos de Python, C++, JavaScript y muchos otros sin quedar limitado a uno solo.

<br><br><strong>Elementos de la interfaz:</strong> El Explorador permite recorrer los archivos de la carpeta abierta; el editor muestra y modifica el código; la terminal integrada ejecuta comandos; y la vista de Control de código fuente facilita revisar cambios de Git. La paleta de comandos permite buscar acciones sin recordar en qué menú se encuentran.

<br><strong>Extensiones e IntelliSense:</strong> Las extensiones agregan funciones para un lenguaje o tarea, como resaltado de sintaxis, autocompletado, formato y depuración. IntelliSense ofrece sugerencias y ayuda contextual mientras escribes, pero no sustituye la comprensión del código ni instala necesariamente todas las herramientas externas que requiere el proyecto.

<br><strong>Python y sus entornos:</strong> Instala Python en el equipo, agrega la extensión de Python en VS Code y selecciona el intérprete correcto para la carpeta del proyecto. Un entorno virtual mantiene las dependencias de ese proyecto separadas de las de otros. Si aparece <code>ModuleNotFoundError</code> aunque instalaste un paquete, verifica que el intérprete activo sea el mismo entorno donde se instaló.

<br><strong>Depuración:</strong> Un punto de interrupción (breakpoint) pausa el programa en una línea. Desde Ejecutar y depurar puedes avanzar paso a paso, observar los valores de variables y localizar dónde cambia el estado del programa. La terminal, en cambio, muestra la salida y los errores de ejecución.`,
    ejemploResuelto: {
        titulo: "Ejecuta y depura un programa pequeño",
        pasos: [
            "Abre en VS Code la carpeta del proyecto para que el editor detecte sus archivos y configuración.",
            "Instala la extensión de Python y selecciona el intérprete instalado o el entorno virtual del proyecto.",
            "Crea main.py y escribe el ejemplo de código.",
            "Ejecuta el archivo en la terminal integrada. Después, coloca un breakpoint en la línea de impresión e inicia Ejecutar y depurar."
        ],
        codigo: 'mensaje = "Hola, mundo"\nprint(mensaje)',
        resultado: "La terminal muestra Hola, mundo. Al depurar, el programa se pausa en el breakpoint y puedes inspeccionar el valor de mensaje."
    },
    ideasClave: [
        "VS Code es un editor ampliable; las extensiones agregan soporte y herramientas para cada lenguaje.",
        "El intérprete seleccionado debe coincidir con el entorno donde instalaste las dependencias.",
        "Los breakpoints pausan la ejecución para revisar variables y avanzar paso a paso."
    ],
    retoAplicacion: {
        pregunta: "Instalaste un paquete de Python, pero el programa aún muestra ModuleNotFoundError. ¿Qué revisarías antes de reinstalarlo?",
        respuesta: "Comprueba qué intérprete está seleccionado en VS Code y si corresponde al entorno donde instalaste el paquete. También verifica que el paquete esté instalado en ese entorno."
    },
    descripcionRecurso: "Interfaz de VS Code con el Explorador a la izquierda, el editor de código al centro y la terminal integrada en la parte inferior.",
    recursoHtml: `
        <img src="assets/visuales/programacion/1.2.2.-interfaz-vscode-imagen.png"
         alt="Interfaz de VS Code con explorador de archivos, editor de código y terminal integrada">`,
    videoId: "TbzrOz8HbFM",
    videoTitulo: "Curso de Visual Studio Code desde CERO (Completo) — Soy Dalto",
    ejercicioPregunta: 
        "¿Cuál de las siguientes opciones describe mejor la ventaja operativa de Visual Studio Code frente a editores de texto básicos como el Bloc de Notas?",
    opciones: [
        "A) Está atado a un único lenguaje de programación propietario e incompatible con otras plataformas",
        "B) Solo funciona en computadoras con hardware muy avanzado y requiere una licencia de pago corporativa.", 
        "C) Su capacidad de potenciar el flujo de trabajo mediante extensiones, autocompletado inteligente (IntelliSense) y una terminal integrada.", 
        "D) Es un sistema operativo diseñado exclusivamente para la creación de bases de datos."
        ],
    respuestaCorrecta: 2,
    retroalimentacionCorrecta: "¡Correcto! VS Code va más allá del texto plano; su arquitectura basada en extensiones permite adaptar el editor a cualquier lenguaje, mientras que herramientas integradas como la terminal y el autocompletado lo convierten en un entorno escalable y productivo, manteniendo un rendimiento ligero, gratuito y multiplataforma.",
    retroalimentacionIncorrecta: "Inténtalo de nuevo. Piensa en las herramientas que VS Code ofrece además de editar texto.",
    quiz: [
        {
            pregunta: "En un proyecto Python, necesitas ejecutar `main.py` y depurar errores sin salir del editor. ¿Qué flujo de trabajo es el más adecuado en VS Code?",
            opciones: [
                "A) Instalar la extensión de Python, seleccionar el intérprete del proyecto y ejecutar o depurar el archivo.",
                "B) Cambiar la extensión del archivo a .html.",
                "C) Instalar una extensión de formato para CSS.",
                "D) Abrir el archivo como texto sin formato."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! La extensión de Python y el intérprete seleccionado permiten ejecutar y depurar el proyecto con el entorno que realmente utiliza.",
            retroalimentacionIncorrecta: "Revisa cómo VS Code configura el soporte del lenguaje y el intérprete del proyecto."
        },
        {
            pregunta: "Al ejecutar el proyecto, aparece `ModuleNotFoundError`, aunque instalaste el paquete requerido. ¿Qué deberías revisar primero?",
            opciones: [
                "A) Si VS Code tiene seleccionado el mismo intérprete o entorno virtual donde instalaste el paquete.",
                "B) Si el nombre de la carpeta del proyecto está en mayúsculas.",
                "C) Si el archivo tiene un tema de color instalado.",
                "D) Si el paquete aparece en la lista de extensiones de temas."
            ],
            respuestaCorrecta: 0,
            retroalimentacionCorrecta: "¡Correcto! El paquete puede estar instalado en otro entorno; selecciona en VS Code el intérprete asociado al proyecto.",
            retroalimentacionIncorrecta: "Comprueba qué intérprete está activo y en qué entorno instalaste el paquete."
        },
        {
            pregunta: "Quieres detener el programa en una línea específica y revisar el valor de una variable. ¿Qué herramienta de VS Code debes usar?",
            opciones: [
                "A) El formato automático del documento.",
                "B) El minimapa del editor.",
                "C) Un punto de interrupción (breakpoint) y la vista Ejecutar y depurar.",
                "D) El cambio de tema de color."
            ],
            respuestaCorrecta: 2,
            retroalimentacionCorrecta: "¡Correcto! Un breakpoint pausa la ejecución y permite inspeccionar variables desde la vista de depuración.",
            retroalimentacionIncorrecta: "Busca la herramienta que pausa la ejecución para inspeccionar el estado del programa."
        }
    ],
    referencias: [
        {
            titulo: "Microsoft. Documentación de Visual Studio Code.",
            url: "https://code.visualstudio.com/docs"
        },
        {
            titulo: "Soy Dalto. Curso de Visual Studio Code desde CERO (video en español).",
            url: "https://www.youtube.com/watch?v=TbzrOz8HbFM"
        }
    ],
    retoPractico: {
        tipo: "ordenar",
        titulo: "Prepara y depura un proyecto Python",
        instrucciones: "Ordena el flujo de trabajo para abrir un proyecto, ejecutarlo y depurarlo en VS Code.",
        items: [
            { id: "run", texto: "Ejecuta main.py y revisa la salida en la terminal." },
            { id: "select-interpreter", texto: "Selecciona el intérprete de Python del proyecto." },
            { id: "create-file", texto: "Crea main.py y escribe el programa." },
            { id: "debug", texto: "Coloca un breakpoint e inicia la depuración." },
            { id: "open-folder", texto: "Abre la carpeta del proyecto en VS Code." }
        ],
        respuestaCorrecta: ["open-folder", "select-interpreter", "create-file", "run", "debug"]
    },
    actividadInteractiva: {
        instrucciones: "Crea un archivo llamado saludo.py en un proyecto de prueba, escribe un programa que imprima Hola, mundo, ejecútalo desde VS Code y coloca un punto de interrupción en la línea de impresión.",
        solucion: "Selecciona el intérprete de Python del proyecto, usa Ejecutar archivo de Python en terminal y después inicia la depuración con el breakpoint para inspeccionar la ejecución."
    }
};
