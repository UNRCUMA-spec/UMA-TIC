# Arquitectura de UMA-TIC

UMA-TIC utiliza HTML, CSS y módulos JavaScript nativos. Node.js se usa para automatización y pruebas; la versión publicada funciona como archivos estáticos en GitHub Pages.

## Responsabilidades

| Ubicación | Responsabilidad |
| --- | --- |
| `index.html` | Estructura principal y puntos de montaje de las vistas. |
| `assets/css/` | Estilos compartidos. |
| `assets/images/` | Imágenes institucionales y recursos compartidos. |
| `assets/visuales/` | Recursos educativos HTML independientes. |
| `src/core/` | Arranque, configuración y navegación entre vistas. |
| `src/components/` | Presentación del catálogo y del detalle, ejercicios, imágenes e interacciones reutilizables. |
| `src/services/` | Acceso al catálogo y búsqueda. |
| `capsulas/` | Datos, recursos e interacción específica de cada cápsula. |
| `scripts/` | Descubrimiento y generación del catálogo, validaciones y servidor local. |
| `tests/` | Pruebas automáticas de los contratos y scripts. |
| `.github/workflows/` | Validación de propuestas y publicación. |

## Cómo llega una cápsula al catálogo

1. Una persona crea un módulo `.js` bajo una de las áreas de `capsulas/` y exporta por defecto su objeto de contenido.
2. El generador recorre los módulos y asigna siempre a cada cápsula un ID derivado de su ruta dentro de `capsulas/`, sin ese prefijo ni `.js`. Valida los metadatos y obtiene un orden estable.
3. Se escribe `src/services/catalogo-generado.js`, con las importaciones y la lista de cápsulas.
4. El arranque importa el catálogo a través de los servicios. Los componentes utilizan esos datos para filtrar, mostrar tarjetas y abrir una cápsula.
5. Al abrir el detalle, los componentes muestran el recurso y el ejercicio. Si existe `activar(contenedor)`, se ejecuta después del renderizado para conectar las interacciones de esa cápsula.

El catálogo generado conserva objetos JavaScript y sus funciones. No convierte las cápsulas a JSON ni requiere un servidor que lea el sistema de archivos desde el navegador.

El generador se ejecuta localmente mediante `npm run catalogo` y en los flujos de validación y publicación. Agregar contenido no requiere registrar importaciones manuales en los archivos centrales ni editar el archivo generado. Los módulos no deben acceder al DOM al importarse, porque la validación también los carga desde Node.js.

## Contrato de contenido

Cada módulo exporta los metadatos del catálogo: `titulo`, `area`, `duracion`, `nivel`, `formato`, `tags` y `explicacion`. No declara `id`; el generador lo asigna tanto a las cápsulas existentes como a las nuevas. El área utiliza el nombre oficial que reconoce el filtro; la correspondencia entre carpetas y nombres se encuentra en [CONTRIBUTING.md](../CONTRIBUTING.md).

Por ejemplo, `capsulas/programacion/git-github.js` produce `programacion/git-github`. Las subcarpetas también forman parte del identificador: `capsulas/sociales/apa-7/citas-directas.js` produciría `sociales/apa-7/citas-directas`. Incluir la ruta completa evita colisiones entre módulos con el mismo nombre en distintas áreas o subcarpetas. Los IDs usan `/` como separador y son iguales para los mismos archivos en cada generación, independientemente del sistema operativo.

Una cápsula que se presenta en el sitio incluye `recursoHtml` y un ejercicio con `ejercicioPregunta`, `opciones` y `respuestaCorrecta`, o una lista `quiz`. Los índices de respuestas comienzan en cero. Los mensajes de retroalimentación y los recursos adicionales permanecen junto al contenido.

Los campos opcionales permiten conservar distintos tipos de cápsula:

- `orden` establece su posición. Las cápsulas sin este campo se ubican después, ordenadas por ruta.
- `vista: 'redisenada'` selecciona el diseño de detalle con ruta de aprendizaje.
- `activar(contenedor)` conecta eventos locales después del renderizado.
- `urlAbrir` dirige a una página HTML independiente; `materia` agrupa las cápsulas sociales.

## Rutas y compatibilidad

Las rutas de los recursos de cápsulas renderizadas en la plataforma se resuelven desde `index.html`. Una página independiente resuelve sus rutas desde su propia ubicación. Se utilizan rutas relativas para permitir tanto la raíz de un dominio como una ruta de proyecto.

El ID depende del área, las subcarpetas y el nombre del archivo. Cambiar `titulo` u otros metadatos no lo modifica; renombrar o mover el módulo sí. El campo `orden` sigue controlando la presentación de forma independiente. No se mantienen alias de los IDs numéricos anteriores; la plataforma usa los IDs para seleccionar cápsulas en el catálogo y no publica enlaces persistentes por ID.

## Validación y publicación

`npm run check` comprueba las convenciones que necesita la plataforma y detecta un catálogo desactualizado; `npm run catalogo` lo regenera. `npm test` ejecuta las pruebas automáticas. La revisión en navegador sigue siendo necesaria para comprobar el aprendizaje, el diseño y la interacción. Estas validaciones no certifican los contenidos académicos ni verifican la disponibilidad de servicios externos.

El flujo de GitHub Pages genera el catálogo antes de preparar los archivos estáticos. En GitHub debe seleccionarse **GitHub Actions** como origen de Pages y habilitarse la ejecución de los workflows. No se necesita desplegar una API ni instalar un servidor de Node.js en producción.

La distribución de responsabilidades de revisión se mantiene en `.github/CODEOWNERS`. El mantenedor inicial refleja el propietario actual del repositorio; el equipo puede añadir responsables por área cuando lo acuerde.
