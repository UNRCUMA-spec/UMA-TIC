import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { validarRecursosCapsulas } from './rutas-locales.mjs';

export const RAIZ = fileURLToPath(new URL('../', import.meta.url));
export const AREAS = Object.freeze({
    programacion: 'Programación y desarrollo de software',
    'bases-de-datos': 'Datos, sistemas de información e inteligencia artificial',
    matematicas: 'Matemáticas y ciencias básicas',
    redes: 'Infraestructura, arquitectura, redes y ciberseguridad',
    gestion: 'Gestión, innovación y administración tecnológica',
    sociales: 'Humanidades, ciencias sociales y formación ética',
    investigacion: 'Investigación, integración y práctica profesional'
});

const rutaWeb = ruta => ruta.split(path.sep).join('/');

/**
 * La ruta del módulo es la única fuente del ID: no requiere reservar números.
 * capsulas/programacion/git-github.js -> programacion/git-github
 * Conserva área y subcarpetas para distinguir nombres iguales en otras rutas.
 * Acepta separadores de Windows, pero publica siempre IDs con barras `/`.
 * Renombrar o mover el archivo cambia su ID; editar el contenido no lo cambia.
 */
export function generarIdCapsula(ruta) {
    const normalizada = typeof ruta === 'string' ? ruta.replaceAll('\\', '/') : '';
    // Las mismas convenciones de nombres funcionan en Windows, Linux y data-*.
    if (!/^capsulas\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)+[a-z0-9]+(?:-[a-z0-9]+)*\.js$/.test(normalizada)) {
        throw new Error('La ruta debe ser capsulas/<area>/<nombre>.js, con segmentos en minúsculas, números y guiones.');
    }
    return normalizada.slice('capsulas/'.length, -'.js'.length);
}

export async function listarArchivos(directorio) {
    const entradas = await readdir(directorio, { withFileTypes: true });
    const grupos = await Promise.all(entradas.map(async entrada => {
        if (entrada.name.startsWith('.') || ['node_modules', '_site', 'coverage', 'dist'].includes(entrada.name)) return [];
        const ruta = path.join(directorio, entrada.name);
        if (entrada.isDirectory()) return listarArchivos(ruta);
        return entrada.isFile() ? [ruta] : [];
    }));
    return grupos.flat().sort();
}

export async function descubrirCapsulas(raiz = RAIZ) {
    const archivos = (await listarArchivos(path.join(raiz, 'capsulas')))
        .filter(archivo => archivo.endsWith('.js'));
    const entradas = await Promise.all(archivos.map(async archivo => {
        const contenido = await readFile(archivo);
        const huella = createHash('sha256').update(contenido).digest('hex');
        const ruta = rutaWeb(path.relative(raiz, archivo));
        try {
            const modulo = await import(`${pathToFileURL(archivo).href}?contenido=${huella}`);
            const contenidoCapsula = modulo.default;
            // Copiamos el objeto sin mutar el módulo ni perder sus funciones.
            // El ID calculado prevalece incluso si se copió un id manual antiguo.
            const capsula = contenidoCapsula && typeof contenidoCapsula === 'object' && !Array.isArray(contenidoCapsula)
                ? { ...contenidoCapsula, id: generarIdCapsula(ruta) }
                : contenidoCapsula;
            return { ruta, capsula };
        } catch (error) {
            throw new Error(`${ruta}: no se pudo cargar el módulo: ${error.message}`, { cause: error });
        }
    }));
    return entradas.sort((a, b) =>
        (a.capsula?.orden ?? Number.MAX_SAFE_INTEGER) - (b.capsula?.orden ?? Number.MAX_SAFE_INTEGER)
        || (a.ruta < b.ruta ? -1 : a.ruta > b.ruta ? 1 : 0));
}

// Recibe las entradas descubiertas, cuyo ID de ruta ya fue asignado.
export function validarCapsulas(entradas) {
    const errores = [];
    const ids = new Map();
    if (!entradas.length) errores.push('No se encontraron cápsulas en capsulas/.');

    for (const { ruta, capsula } of entradas) {
        const fallo = mensaje => errores.push(`${ruta}: ${mensaje}`);
        if (!capsula || typeof capsula !== 'object' || Array.isArray(capsula)) {
            fallo('el módulo debe exportar por defecto un objeto de cápsula.');
            continue;
        }
        try {
            const id = generarIdCapsula(ruta);
            if (capsula.id !== id) fallo(`id debe ser el generado desde la ruta: ${id}. Ejecuta npm run catalogo.`);
            if (ids.has(id)) fallo(`id ${id} duplicado; ya existe en ${ids.get(id)}.`);
            else ids.set(id, ruta);
        } catch (error) {
            fallo(error.message);
        }

        for (const campo of ['titulo', 'area', 'duracion', 'nivel', 'formato', 'explicacion']) {
            if (typeof capsula[campo] !== 'string' || !capsula[campo].trim()) fallo(`${campo} debe ser un texto no vacío.`);
        }
        const categoria = ruta.replaceAll('\\', '/').split('/')[1];
        if (!AREAS[categoria]) fallo(`categoría desconocida: ${categoria}.`);
        else if (capsula.area !== AREAS[categoria]) fallo(`area debe coincidir con la categoría ${categoria}: ${AREAS[categoria]}.`);
        if (!Array.isArray(capsula.tags) || capsula.tags.some(tag => typeof tag !== 'string' || !tag.trim())) fallo('tags debe ser un arreglo de textos no vacíos.');
        if (capsula.orden !== undefined && (!Number.isFinite(capsula.orden) || capsula.orden < 0)) fallo('orden debe ser un número positivo o cero.');
        if (capsula.vista !== undefined && !['anterior', 'redisenada'].includes(capsula.vista)) fallo('vista debe ser anterior o redisenada.');
        if (capsula.activar !== undefined && typeof capsula.activar !== 'function') fallo('activar debe ser una función.');

        if (capsula.urlAbrir !== undefined) {
            if (typeof capsula.urlAbrir !== 'string' || !capsula.urlAbrir.trim()) fallo('urlAbrir debe ser una ruta no vacía.');
            continue;
        }
        if (typeof capsula.recursoHtml !== 'string') fallo('recursoHtml debe ser texto HTML.');
        const preguntas = capsula.quiz?.length ? capsula.quiz : [{
            pregunta: capsula.ejercicioPregunta,
            opciones: capsula.opciones,
            respuestaCorrecta: capsula.respuestaCorrecta
        }];
        if (capsula.quiz !== undefined && !Array.isArray(capsula.quiz)) fallo('quiz debe ser un arreglo.');
        if (!Array.isArray(preguntas)) continue;
        preguntas.forEach((pregunta, indice) => {
            if (!pregunta || typeof pregunta.pregunta !== 'string' || !pregunta.pregunta.trim()) fallo(`pregunta ${indice + 1}: falta el texto.`);
            if (!Array.isArray(pregunta?.opciones) || pregunta.opciones.length < 2 || pregunta.opciones.some(opcion => typeof opcion !== 'string' || !opcion.trim())) fallo(`pregunta ${indice + 1}: se requieren al menos dos opciones de texto.`);
            if (!Number.isInteger(pregunta?.respuestaCorrecta) || pregunta.respuestaCorrecta < 0 || pregunta.respuestaCorrecta >= (pregunta.opciones?.length ?? 0)) fallo(`pregunta ${indice + 1}: respuestaCorrecta está fuera del rango de opciones.`);
        });
    }
    if (errores.length) throw new Error(errores.join('\n'));
    return entradas;
}

export function crearCatalogo(entradas, destino = 'src/services/catalogo-generado.js') {
    const lineas = [
        '// Generado automáticamente por scripts/generar-catalogo.mjs.',
        '// Agrega cápsulas en capsulas/; no edites este archivo manualmente.'
    ];
    entradas.forEach(({ ruta }, indice) => {
        let relativa = path.posix.relative(path.posix.dirname(rutaWeb(destino)), ruta);
        if (!relativa.startsWith('.')) relativa = `./${relativa}`;
        lineas.push(`import capsula${indice} from ${JSON.stringify(relativa)};`);
    });
    lineas.push('', 'export const listaCapsulas = [');
    // El navegador recibe el mismo ID que se validó en Node.js, sin ejecutar
    // scripts de descubrimiento ni pedir al colaborador que declare el campo.
    entradas.forEach(({ ruta }, indice) => lineas.push(`    { ...capsula${indice}, id: ${JSON.stringify(generarIdCapsula(ruta))} },`));
    lineas.push('];', '');
    return lineas.join('\n');
}

export async function generarCatalogo({ raiz = RAIZ, destino = 'src/services/catalogo-generado.js', comprobar = false } = {}) {
    const entradas = validarCapsulas(await descubrirCapsulas(raiz));
    await validarRecursosCapsulas(raiz, entradas);
    const archivo = path.resolve(raiz, destino);
    const relativa = path.relative(raiz, archivo);
    if (relativa.startsWith(`..${path.sep}`) || path.isAbsolute(relativa)) throw new Error('El catálogo debe generarse dentro del proyecto.');
    const contenido = crearCatalogo(entradas, rutaWeb(relativa));
    if (comprobar) {
        let actual;
        try { actual = await readFile(archivo, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
        if (actual?.replace(/\r\n/g, '\n') !== contenido) throw new Error('El catálogo está desactualizado. Ejecuta npm run catalogo.');
    } else {
        await mkdir(path.dirname(archivo), { recursive: true });
        await writeFile(archivo, contenido, 'utf8');
    }
    return { cantidad: entradas.length, destino, contenido };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const argumentos = process.argv.slice(2);
        const posicion = argumentos.indexOf('--output');
        if (posicion !== -1 && !argumentos[posicion + 1]) throw new Error('Falta la ruta de --output.');
        const resultado = await generarCatalogo({
            comprobar: argumentos.includes('--check'),
            destino: posicion === -1 ? undefined : argumentos[posicion + 1]
        });
        console.log(`Catálogo ${argumentos.includes('--check') ? 'verificado' : 'generado'}: ${resultado.cantidad} cápsulas (${resultado.destino}).`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
