import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { AREAS, crearCatalogo, descubrirCapsulas, generarCatalogo, generarIdCapsula, validarCapsulas } from '../scripts/generar-catalogo.mjs';
import { resolverRutaLocal, validarEnlacesProyecto, validarRecursosCapsulas } from '../scripts/rutas-locales.mjs';

const capsula = (id, cambios = {}) => ({
    titulo: `Cápsula ${id}`,
    area: AREAS.programacion,
    duracion: '5 min',
    nivel: 'Inicial',
    formato: 'Lectura',
    tags: ['Programación'],
    explicacion: 'Un concepto con un ejercicio para practicar.',
    recursoHtml: '<p>Contenido de la cápsula.</p>',
    ejercicioPregunta: '¿Cuál es la respuesta correcta?',
    opciones: ['La primera', 'La segunda'],
    respuestaCorrecta: 0,
    ...cambios
});

async function proyectoTemporal(t) {
    const raiz = await mkdtemp(path.join(os.tmpdir(), 'uma-tic-test-'));
    t.after(() => rm(raiz, { recursive: true, force: true }));
    await mkdir(path.join(raiz, 'capsulas/programacion'), { recursive: true });
    await writeFile(path.join(raiz, 'package.json'), '{"type":"module"}');
    return raiz;
}

async function guardarCapsula(raiz, nombre, objeto, categoria = 'programacion') {
    const archivo = path.join(raiz, 'capsulas', categoria, nombre);
    await mkdir(path.dirname(archivo), { recursive: true });
    await writeFile(archivo, `export default ${JSON.stringify(objeto)};\n`);
    return archivo;
}

async function importarCatalogo(raiz, revision = 1) {
    const archivo = path.join(raiz, 'src/services/catalogo-generado.js');
    return (await import(`${pathToFileURL(archivo).href}?revision=${revision}`)).listaCapsulas;
}

test('una cápsula nueva sin id aparece al importar el catálogo generado', async t => {
    const raiz = await proyectoTemporal(t);
    await guardarCapsula(raiz, 'primera.js', capsula(1));
    assert.equal((await descubrirCapsulas(raiz)).length, 1);
    const nueva = capsula(2);
    assert.equal(Object.hasOwn(nueva, 'id'), false);
    await guardarCapsula(raiz, 'otra-unidad/nueva.js', nueva);
    const resultado = await generarCatalogo({ raiz });
    assert.equal(resultado.cantidad, 2);
    const publicada = (await importarCatalogo(raiz)).find(item => item.id === 'programacion/otra-unidad/nueva');
    assert.deepEqual(publicada, { ...nueva, id: 'programacion/otra-unidad/nueva' });
});

test('genera contenido determinista y conserva orden explícito antes del alfabético', async t => {
    const raiz = await proyectoTemporal(t);
    await guardarCapsula(raiz, 'b.js', capsula(2));
    await guardarCapsula(raiz, 'a.js', capsula(1));
    await guardarCapsula(raiz, 'z.js', capsula(3, { orden: 0 }));
    const entradas = await descubrirCapsulas(raiz);
    assert.deepEqual(entradas.map(item => item.capsula.id), ['programacion/z', 'programacion/a', 'programacion/b']);
    const primero = await generarCatalogo({ raiz });
    const segundo = await generarCatalogo({ raiz });
    assert.equal(primero.contenido, segundo.contenido);
    assert.deepEqual((await importarCatalogo(raiz)).map(item => item.id), entradas.map(item => item.capsula.id));
    await assert.doesNotReject(generarCatalogo({ raiz, comprobar: true }));
});

test('editar contenido o agregar otra cápsula no cambia los IDs existentes', async t => {
    const raiz = await proyectoTemporal(t);
    await guardarCapsula(raiz, 'git-github.js', capsula(1));
    await generarCatalogo({ raiz });
    const anterior = (await importarCatalogo(raiz))[0];
    await guardarCapsula(raiz, 'git-github.js', capsula(1, { titulo: 'Contenido actualizado' }));
    await guardarCapsula(raiz, 'antes-en-orden.js', capsula(2));
    const entradas = await descubrirCapsulas(raiz);
    const actualizada = entradas.find(item => item.ruta.endsWith('/git-github.js')).capsula;
    assert.equal(actualizada.id, anterior.id);
    assert.equal(actualizada.titulo, 'Contenido actualizado');
    await generarCatalogo({ raiz });
    assert.deepEqual((await importarCatalogo(raiz, 2)).map(item => item.id), ['programacion/antes-en-orden', 'programacion/git-github']);
});

test('el mismo nombre de archivo en dos áreas produce IDs distintos', async t => {
    const raiz = await proyectoTemporal(t);
    await guardarCapsula(raiz, 'git-github.js', capsula(1));
    await guardarCapsula(raiz, 'git-github.js', capsula(2, { area: AREAS['bases-de-datos'] }), 'bases-de-datos');
    await generarCatalogo({ raiz });
    const ids = (await importarCatalogo(raiz)).map(item => item.id);
    assert.deepEqual(new Set(ids), new Set(['programacion/git-github', 'bases-de-datos/git-github']));
});

test('deriva IDs de rutas anidadas con separadores Unix o Windows', () => {
    assert.equal(generarIdCapsula('capsulas/programacion/git-github.js'), 'programacion/git-github');
    assert.equal(generarIdCapsula('capsulas/programacion/git/ramas-2.js'), 'programacion/git/ramas-2');
    assert.equal(generarIdCapsula('capsulas\\programacion\\git\\ramas-2.js'), 'programacion/git/ramas-2');
    assert.equal(generarIdCapsula('capsulas/bases-de-datos/sql-nosql.js'), 'bases-de-datos/sql-nosql');
});

test('rechaza rutas ambiguas o nombres incompatibles con el contrato', () => {
    for (const ruta of [
        'programacion/git.js', 'capsulas/git.js', 'capsulas/Programacion/git.js',
        'capsulas/programacion/Git.js', 'capsulas/programacion/con espacio.js',
        'capsulas/programacion/con_guion.js', 'capsulas/programacion/cápsula.js',
        'capsulas/programacion/../git.js', 'capsulas/programacion/git.mjs',
        'capsulas/programacion/git.js?version=1'
    ]) assert.throws(() => generarIdCapsula(ruta), undefined, ruta);
});

test('renombrar el archivo cambia el ID sin modificar el contenido académico', async t => {
    const raiz = await proyectoTemporal(t);
    const archivo = await guardarCapsula(raiz, 'antes.js', capsula(1));
    const anterior = (await descubrirCapsulas(raiz))[0].capsula;
    await rename(archivo, path.join(path.dirname(archivo), 'despues.js'));
    const actual = (await descubrirCapsulas(raiz))[0].capsula;
    assert.equal(anterior.id, 'programacion/antes');
    assert.equal(actual.id, 'programacion/despues');
    const { id: idAnterior, ...contenidoAnterior } = anterior;
    const { id: idActual, ...contenidoActual } = actual;
    assert.deepEqual(contenidoActual, contenidoAnterior);
});

test('ignora un id manual sin mutar el objeto exportado por la cápsula', async t => {
    const raiz = await proyectoTemporal(t);
    const archivo = path.join(raiz, 'capsulas/programacion/identidad.js');
    const contenido = capsula(1, { id: 999 });
    await writeFile(archivo, `export default Object.freeze(${JSON.stringify(contenido)});`);
    const original = (await import(pathToFileURL(archivo).href)).default;
    const descubierta = (await descubrirCapsulas(raiz))[0].capsula;
    assert.equal(descubierta.id, 'programacion/identidad');
    assert.deepEqual(original, contenido);
    await generarCatalogo({ raiz });
    assert.equal((await importarCatalogo(raiz))[0].id, 'programacion/identidad');
    assert.equal(original.id, 999);
    assert.equal(Object.isFrozen(original), true);
});

test('rechaza un ID que no corresponde a la ruta de la cápsula', () => {
    assert.throws(() => validarCapsulas([capsulaEntrada(1, { id: 'programacion/otro-archivo' })]), /id|identificador/i);
});

test('detecta catálogo ausente u obsoleto y se corrige regenerando', async t => {
    const raiz = await proyectoTemporal(t);
    await guardarCapsula(raiz, 'primera.js', capsula(1));
    await assert.rejects(generarCatalogo({ raiz, comprobar: true }), /desactualizado/);
    await generarCatalogo({ raiz });
    await guardarCapsula(raiz, 'nueva.js', capsula(2));
    await assert.rejects(generarCatalogo({ raiz, comprobar: true }), /desactualizado/);
    await generarCatalogo({ raiz });
    await assert.doesNotReject(generarCatalogo({ raiz, comprobar: true }));
});

test('rechaza rutas que producen un ID duplicado', () => {
    const entrada = capsulaEntrada(1);
    assert.throws(() => validarCapsulas([entrada, { ...entrada, capsula: { ...entrada.capsula } }]), /duplicad/i);
});

test('identifica el archivo de una cápsula con sintaxis inválida', async t => {
    const raiz = await proyectoTemporal(t);
    await writeFile(path.join(raiz, 'capsulas/programacion/rota.js'), 'export default { titulo: ; };');
    await assert.rejects(descubrirCapsulas(raiz), /capsulas\/programacion\/rota\.js: no se pudo cargar el módulo/);
});

const capsulaEntrada = (numero, cambios = {}) => {
    const ruta = `capsulas/programacion/capsula-${numero}.js`;
    return { ruta, capsula: { ...capsula(numero), id: generarIdCapsula(ruta), ...cambios } };
};

test('rechaza metadatos, área y respuestas inválidas', () => {
    assert.throws(() => validarCapsulas([capsulaEntrada(1, { titulo: '', area: 'Otra área', respuestaCorrecta: 8 })]), error => {
        assert.match(error.message, /titulo debe/);
        assert.match(error.message, /area debe coincidir/);
        assert.match(error.message, /respuestaCorrecta está fuera/);
        return true;
    });
    assert.throws(() => validarCapsulas([capsulaEntrada(1, { quiz: [{ pregunta: '¿Pregunta?', opciones: ['Una'], respuestaCorrecta: 0 }] })]), /al menos dos opciones/);
});

test('permite cápsulas HTML independientes sin quiz duplicado en metadatos', () => {
    const item = capsulaEntrada(1, { urlAbrir: 'capsulas/programacion/leccion.html', ejercicioPregunta: '', opciones: [], respuestaCorrecta: 0 });
    assert.doesNotThrow(() => validarCapsulas([item]));
});

test('el catálogo conserva contenido, orden y funciones de activación', async t => {
    const raiz = await proyectoTemporal(t);
    const archivo = path.join(raiz, 'capsulas/programacion/interactiva.js');
    const contenido = capsula(1, { orden: 7, vista: 'redisenada' });
    await writeFile(archivo, `export default { ...${JSON.stringify(contenido)}, activar(contenedor) { contenedor.activado = true; } };`);
    const entradas = await descubrirCapsulas(raiz);
    assert.match(crearCatalogo(entradas), /^import capsula0 from "\.\.\/\.\.\/capsulas\/programacion\/interactiva\.js";/m);
    await generarCatalogo({ raiz });
    const publicada = (await importarCatalogo(raiz))[0];
    const original = (await import(pathToFileURL(archivo).href)).default;
    assert.equal(publicada.activar, original.activar);
    assert.equal(publicada.orden, 7);
    assert.equal(publicada.recursoHtml, contenido.recursoHtml);
    assert.deepEqual(publicada.opciones, contenido.opciones);
    assert.equal(publicada.vista, 'redisenada');
    const contenedor = {};
    publicada.activar(contenedor);
    assert.equal(contenedor.activado, true);
});

test('resuelve rutas relativas desde páginas anidadas y desde un subpath de Pages', () => {
    assert.equal(resolverRutaLocal('../../../assets/css/sociales.css', 'capsulas/sociales/equidad/leccion.html'), 'assets/css/sociales.css');
    assert.equal(resolverRutaLocal('capsulas/programacion/visual-studio-code.js?version=1#contenido', 'index.html', '/curso/'), 'capsulas/programacion/visual-studio-code.js');
    assert.equal(resolverRutaLocal('/curso/assets/images/imagen%20uno.png', 'index.html', '/curso/'), 'assets/images/imagen uno.png');
    assert.equal(resolverRutaLocal('#preguntas'), null);
    assert.equal(resolverRutaLocal('https://ejemplo.org/recurso'), null);
    assert.equal(resolverRutaLocal('data:image/png;base64,abc'), null);
    assert.throws(() => resolverRutaLocal('/assets/css/general.css', 'index.html', '/curso/'), /sale del sitio/);
});

test('detecta recursos inexistentes y diferencias de mayúsculas incluso en Windows', async t => {
    const raiz = await proyectoTemporal(t);
    await mkdir(path.join(raiz, 'assets/images'), { recursive: true });
    await writeFile(path.join(raiz, 'assets/images/Logo.png'), 'imagen');
    await assert.rejects(validarRecursosCapsulas(raiz, [capsulaEntrada(1, { recursoHtml: '<img src="assets/images/logo.png">' })]), /no existe assets\/images\/logo\.png/);
    await assert.doesNotReject(validarRecursosCapsulas(raiz, [capsulaEntrada(1, { recursoHtml: '<img src="assets/images/Logo.png">' })]));
});

test('valida enlaces HTML y módulos relativos sin confundir URLs externas', async t => {
    const raiz = await proyectoTemporal(t);
    await writeFile(path.join(raiz, 'index.html'), '<a href="https://ejemplo.org">Fuente</a><script type="module" src="src/app.js"></script>');
    await mkdir(path.join(raiz, 'src'), { recursive: true });
    await writeFile(path.join(raiz, 'src/app.js'), 'import { valor } from "./faltante.js";');
    await assert.rejects(validarEnlacesProyecto(raiz), /faltante\.js/);
    await writeFile(path.join(raiz, 'src/faltante.js'), 'export const valor = 1;');
    await assert.doesNotReject(validarEnlacesProyecto(raiz));
});
