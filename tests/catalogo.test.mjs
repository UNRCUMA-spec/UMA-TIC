import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { AREAS, crearCatalogo, descubrirCapsulas, generarCatalogo, validarCapsulas } from '../scripts/generar-catalogo.mjs';
import { resolverRutaLocal, validarEnlacesProyecto, validarRecursosCapsulas } from '../scripts/rutas-locales.mjs';

const capsula = (id, cambios = {}) => ({
    id,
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

async function guardarCapsula(raiz, nombre, objeto) {
    const archivo = path.join(raiz, 'capsulas/programacion', nombre);
    await mkdir(path.dirname(archivo), { recursive: true });
    await writeFile(archivo, `export default ${JSON.stringify(objeto)};\n`);
}

test('descubre una cápsula nueva en un subdirectorio sin editar un registro', async t => {
    const raiz = await proyectoTemporal(t);
    await guardarCapsula(raiz, 'primera.js', capsula(1));
    assert.equal((await descubrirCapsulas(raiz)).length, 1);
    await guardarCapsula(raiz, 'otra-unidad/nueva.js', capsula(2));
    const resultado = await generarCatalogo({ raiz });
    assert.equal(resultado.cantidad, 2);
    assert.match(resultado.contenido, /otra-unidad\/nueva\.js/);
    assert.match(resultado.contenido, /export const listaCapsulas/);
});

test('genera contenido determinista y conserva orden explícito antes del alfabético', async t => {
    const raiz = await proyectoTemporal(t);
    await guardarCapsula(raiz, 'b.js', capsula(2));
    await guardarCapsula(raiz, 'a.js', capsula(1));
    await guardarCapsula(raiz, 'z.js', capsula(3, { orden: 0 }));
    const entradas = await descubrirCapsulas(raiz);
    assert.deepEqual(entradas.map(item => item.capsula.id), [3, 1, 2]);
    const primero = await generarCatalogo({ raiz });
    const segundo = await generarCatalogo({ raiz });
    assert.equal(primero.contenido, segundo.contenido);
    await assert.doesNotReject(generarCatalogo({ raiz, comprobar: true }));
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

test('rechaza IDs duplicados con las dos rutas en el diagnóstico', () => {
    assert.throws(() => validarCapsulas([capsulaEntrada(1), { ...capsulaEntrada(1), ruta: 'capsulas/programacion/otra.js' }]), /id 1 duplicado; ya existe en capsulas\/programacion\/capsula-1\.js/);
});

test('identifica el archivo de una cápsula con sintaxis inválida', async t => {
    const raiz = await proyectoTemporal(t);
    await writeFile(path.join(raiz, 'capsulas/programacion/rota.js'), 'export default { id: ; };');
    await assert.rejects(descubrirCapsulas(raiz), /capsulas\/programacion\/rota\.js: no se pudo cargar el módulo/);
});

const capsulaEntrada = (id, cambios = {}) => ({ ruta: `capsulas/programacion/capsula-${id}.js`, capsula: capsula(id, cambios) });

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

test('el catálogo importa objetos vivos y conserva funciones de activación', async t => {
    const raiz = await proyectoTemporal(t);
    await writeFile(path.join(raiz, 'capsulas/programacion/interactiva.js'), `export default { ...${JSON.stringify(capsula(1))}, activar(contenedor) { contenedor.activado = true; } };`);
    const entradas = await descubrirCapsulas(raiz);
    assert.equal(typeof entradas[0].capsula.activar, 'function');
    const contenedor = {};
    entradas[0].capsula.activar(contenedor);
    assert.equal(contenedor.activado, true);
    assert.match(crearCatalogo(entradas), /^import capsula0 from "\.\.\/\.\.\/capsulas\/programacion\/interactiva\.js";/m);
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
