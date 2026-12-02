# UMA-TIC | Unidades de Microaprendizaje TIC

**UMA-TIC** es una plataforma educativa de la **Universidad Nacional Rosario Castellanos (UNRC)**, desarrollada como parte de los proyectos de prácticas profesionales de la Licenciatura en Tecnologías de la Información y la Comunicación. Ofrece cápsulas de microaprendizaje con recursos y actividades para reforzar conocimientos del plan de estudios.

Cada cápsula tiene su propio módulo. El catálogo se descubre y genera automáticamente, por lo que incorporar contenido no requiere modificar la navegación, los componentes ni `index.html`.

## Desarrollo local

Se necesita **Node.js 22 o posterior** y npm. El proyecto no tiene dependencias que instalar.

```sh
npm run dev
```

En Windows PowerShell, si la política de ejecución bloquea `npm.ps1`, usa `npm.cmd` en los mismos comandos, por ejemplo `npm.cmd run dev` o `npm.cmd test`.

Abre la dirección que indique el servidor. Este comando genera primero el catálogo. Los módulos JavaScript necesitan servirse por HTTP; abrir `index.html` con doble clic no permite ejecutar la plataforma correctamente. Después de agregar o renombrar una cápsula con el servidor abierto, ejecuta `npm run catalogo` y recarga la página.

```sh
npm run catalogo
npm run check
npm test
```

Estas comprobaciones validan el contenido, el catálogo y la estructura local del proyecto. Si `check` detecta un catálogo desactualizado, regénéralo. No comprueban la disponibilidad ni la calidad de los recursos externos.

## Estructura

```text
UMA-TIC.github.io/
├── .github/
│   ├── workflows/              # Validación y publicación en GitHub Pages
│   ├── CODEOWNERS              # Responsables de revisión
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   ├── css/                    # Estilos generales y de cápsulas sociales
│   ├── images/                 # Imágenes compartidas
│   └── visuales/               # Recursos educativos HTML
├── src/
│   ├── core/                   # Arranque, navegación y configuración
│   ├── components/             # Catálogo, detalle, ejercicios e imágenes
│   └── services/               # Búsqueda y catálogo generado
├── capsulas/
│   ├── programacion/
│   ├── bases-de-datos/
│   ├── matematicas/
│   ├── redes/
│   ├── gestion/
│   ├── sociales/
│   └── investigacion/
├── scripts/                    # Generación, validación y servidor local
├── tests/                      # Pruebas automatizadas
├── docs/                       # Documentación técnica
├── index.html
├── package.json
├── CONTRIBUTING.md
├── .gitattributes
└── .gitignore
```

Las carpetas con rutas anteriores contienen redirecciones para conservar los enlaces compartidos. El contenido que se mantiene y edita está en `capsulas/` y `assets/`.

## Agregar contenido

1. Crea un archivo `capsulas/<area>/<nombre-del-tema>.js` con un objeto exportado por defecto y un ID único.
2. Agrega los recursos que necesites y verifica sus rutas.
3. Genera el catálogo, comprueba el resultado localmente y ejecuta las validaciones.
4. Abre una propuesta de cambio con el contenido y sus fuentes.

Consulta el ejemplo completo y las áreas admitidas en [CONTRIBUTING.md](CONTRIBUTING.md). El archivo `src/services/catalogo-generado.js` se obtiene por script y no se edita a mano. Puedes contribuir únicamente con el módulo y sus recursos: los workflows regeneran el catálogo antes de validar y publicar.

## GitHub Pages

La plataforma sigue siendo un sitio estático compatible con GitHub Pages, sin servidor de aplicación ni servicios de pago añadidos. El flujo de publicación genera el catálogo y publica los archivos estáticos.

Para activar este flujo, una persona administradora del repositorio debe seleccionar **Settings → Pages → Build and deployment → Source → GitHub Actions** y comprobar que Actions esté habilitado. Los cambios de configuración del repositorio se hacen en GitHub; no forman parte de la ejecución local. Consulta la [guía oficial de workflows de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

La organización del código y el recorrido de una cápsula se describen en [docs/arquitectura.md](docs/arquitectura.md).
