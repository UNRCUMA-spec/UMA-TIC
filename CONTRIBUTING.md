# Guía para colaborar

El contenido académico se incorpora en archivos independientes dentro de `capsulas/`. Para agregar una cápsula no es necesario editar `index.html`, la navegación o los componentes compartidos.

## Preparación

Usa Node.js 22 o posterior. No necesitas ejecutar `npm install`, porque los scripts y las pruebas utilizan las herramientas incluidas en Node.js.

```sh
npm run dev
```

Trabaja en una rama propia y abre la plataforma en la dirección HTTP que muestre el servidor. El comando genera el catálogo antes de iniciar.

En Windows PowerShell, si se bloquea `npm.ps1` por la política de ejecución, sustituye `npm` por `npm.cmd`: por ejemplo, `npm.cmd run dev` y `npm.cmd test`.

## Crear una cápsula

Escoge la carpeta del área y utiliza un nombre breve, sin espacios, acentos ni mayúsculas: por ejemplo, `capsulas/programacion/bucles-for.js`. Cada archivo `.js` de contenido debe exportar por defecto una sola cápsula; guarda sus páginas HTML, imágenes u otros recursos en archivos separados.

Los valores de `area` deben coincidir exactamente con los siguientes:

| Carpeta | Valor de `area` |
| --- | --- |
| `programacion` | `Programación y desarrollo de software` |
| `bases-de-datos` | `Datos, sistemas de información e inteligencia artificial` |
| `matematicas` | `Matemáticas y ciencias básicas` |
| `redes` | `Infraestructura, arquitectura, redes y ciberseguridad` |
| `gestion` | `Gestión, innovación y administración tecnológica` |
| `sociales` | `Humanidades, ciencias sociales y formación ética` |
| `investigacion` | `Investigación, integración y práctica profesional` |

```js
export default {
    id: 9001,
    titulo: 'Recorrer una lista con un bucle',
    area: 'Programación y desarrollo de software',
    duracion: '5 min',
    nivel: 'Inicial',
    formato: 'Lectura breve con ejercicio',
    tags: ['Programación', 'Bucles'],
    explicacion: 'Un bucle repite una operación para cada elemento de una lista.',
    recursoHtml: `
        <div>
            <p>Este bucle muestra los valores del 0 al 2.</p>
            <pre><code>for (let i = 0; i &lt; 3; i++) {
    console.log(i);
}</code></pre>
        </div>
    `,
    ejercicioPregunta: '¿Cuántas veces se ejecuta el cuerpo del bucle?',
    opciones: ['Dos veces', 'Tres veces', 'Cuatro veces'],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: 'Correcto: se ejecuta para i = 0, 1 y 2.',
    retroalimentacionIncorrecta: 'Revisa los valores que cumplen i < 3.'
};
```

El ID del ejemplo es ilustrativo: comprueba que esté libre antes de usarlo. El campo opcional `orden` permite conservar una posición en el catálogo; si se omite, la cápsula se agrega después de las que tienen orden, con un resultado estable según su ruta. No renumeres las cápsulas existentes para incorporar contenido.

El campo opcional `vista: 'redisenada'` selecciona el diseño de detalle con ruta de aprendizaje. Revisa una cápsula existente del mismo tipo antes de agregar campos avanzados como `quiz`, `referencias` o `retoPractico`.

Para mostrar una portada en la tarjeta del catálogo, agrega `mostrarPortadaCatalogo: true`, `imagenPortada` con la ruta de la imagen e `imagenAlt` con una descripción breve de su contenido. La portada se activa por cápsula para conservar la presentación de las demás. Se recomienda una imagen horizontal de proporción 16:9; las rutas locales se comprueban durante la validación.

Para un cuestionario de varias preguntas, usa `quiz` con objetos que incluyan `pregunta`, `opciones` y `respuestaCorrecta`; cada pregunta puede incluir sus propios mensajes de retroalimentación. Una cápsula social que abre una página independiente usa `urlAbrir` y `materia`; consulta los módulos de `capsulas/sociales/` como referencia.

## Recursos e interacciones

Las rutas de `src`, `href` y `urlAbrir` dentro de los datos de una cápsula se resuelven desde `index.html`. Por ejemplo, una imagen compartida utiliza `assets/images/mi-imagen.png`. Evita rutas que empiecen con `/`, para que el sitio funcione también dentro de una subcarpeta de GitHub Pages. En una página HTML independiente, calcula las rutas desde la ubicación de esa página.

Si la cápsula necesita interacción adicional, agrega un método `activar(contenedor)` al objeto exportado. El detalle lo ejecuta después de insertar el contenido. Busca los controles dentro de ese contenedor y conecta sus eventos con `addEventListener`:

```js
activar(contenedor) {
    contenedor.querySelector('[data-mostrar-pista]')?.addEventListener('click', () => {
        contenedor.querySelector('[data-pista]')?.removeAttribute('hidden');
    });
}
```

Incluye los elementos correspondientes en `recursoHtml`. Mantén el código de la actividad en su cápsula, sin crear funciones globales ni modificar el arranque del sitio. No agregues etiquetas `<script>` al HTML insertado. El código del módulo debe poder importarse en Node.js para validación: accede a `document` o `window` dentro de `activar`, no al cargar el archivo.

Usa botones accesibles, textos alternativos para imágenes y fuentes académicas identificables. Comprueba el contenido y las respuestas antes de enviarlo a revisión.

## Comprobar y proponer el cambio

```sh
npm run catalogo
npm run check
npm test
```

El generador encuentra los módulos sin mantener una lista manual. No edites `src/services/catalogo-generado.js`: se regenera para la vista previa y durante la publicación. Puedes proponer únicamente tu módulo y sus recursos; los workflows generan el catálogo antes de comprobar o publicar. Si el archivo generado aparece en tu cambio, resuelve cualquier conflicto ejecutando el generador de nuevo.

Si `npm run check` avisa que el catálogo está desactualizado, ejecuta `npm run catalogo` y repite la comprobación. Las verificaciones automáticas ayudan a detectar problemas de estructura y rutas locales; revisa manualmente los enlaces externos, la exactitud académica, la lectura en móvil y la interacción del ejercicio.

Abre una pull request y completa la plantilla con el tema, el área, los recursos y las comprobaciones realizadas. Evita mezclar la incorporación de contenido con cambios generales de diseño o navegación. Los responsables de revisión se indican en `.github/CODEOWNERS`; las asignaciones pueden ampliarse por área conforme el equipo las acuerde.

