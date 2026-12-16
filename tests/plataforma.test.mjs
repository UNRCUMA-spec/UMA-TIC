import test from 'node:test';
import assert from 'node:assert/strict';
import { listaCapsulas, obtenerCapsula, obtenerFormatos } from '../src/services/catalogo.js';
import { verDetalleCapsula } from '../src/components/detalle-capsula.js';
import { renderCatalogo } from '../src/components/catalogo.js';
import { generarIdCapsula, listarArchivos, RAIZ } from '../scripts/generar-catalogo.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Este adaptador comprueba integración y generación de HTML, sin sustituir
// la revisión visual en un navegador real.
function prepararDocumento() {
    const elementos = new Map();
    const elemento = () => ({
        innerHTML: '', className: '',
        classList: { add() {}, remove() {} },
        querySelectorAll: () => [],
        querySelector: () => null
    });
    for (const id of ['sec-inicio', 'sec-catalogo', 'sec-capsula', 'sec-acerca', 'detalleCapsulaContenido', 'gridCapsulas']) {
        elementos.set(id, elemento());
    }
    const botonVolver = elemento();
    elementos.get('sec-capsula').querySelector = () => botonVolver;
    globalThis.document = {
        getElementById: id => elementos.get(id),
        querySelectorAll: () => [],
        dispatchEvent() {}
    };
    let href = 'https://uma-tic.invalid/';
    const location = {};
    Object.defineProperty(location, 'href', {
        get: () => href,
        set: value => { href = new URL(value, href).href; }
    });
    globalThis.window = {
        location,
        history: {
            pushState(_state, _title, url) { location.href = new URL(url, location.href).href; },
            replaceState(_state, _title, url) { location.href = new URL(url, location.href).href; }
        },
        scrollTo() {}
    };
    return elementos;
}

test('todas las cápsulas del catálogo se abren con su módulo y vista', () => {
    const elementos = prepararDocumento();
    try {
        assert.ok(listaCapsulas.length > 0);
        for (const capsula of listaCapsulas) {
            window.location.href = 'https://uma-tic.invalid/';
            assert.equal(typeof capsula.id, 'string');
            assert.equal(obtenerCapsula(capsula.id), capsula);
            verDetalleCapsula(capsula.id);
            if (capsula.urlAbrir) {
                assert.equal(window.location.href, new URL(capsula.urlAbrir, 'https://uma-tic.invalid/').href);
            } else {
                const html = elementos.get('detalleCapsulaContenido').innerHTML;
                assert.ok(html.includes(capsula.titulo), capsula.titulo);
                assert.ok(html.includes(capsula.recursoHtml), `recurso de ${capsula.titulo}`);
                assert.ok(html.includes('practice-answer-feedback'), `retroalimentación de ${capsula.titulo}`);
                assert.ok(!html.includes('onclick='), `eventos locales de ${capsula.titulo}`);
                assert.equal(html.includes('capsule-shell'), capsula.vista === 'redisenada', capsula.titulo);
            }
        }
    } finally {
        delete globalThis.document;
        delete globalThis.window;
    }
});

test('el catálogo muestra cada ID único y deriva todos los formatos', () => {
    const elementos = prepararDocumento();
    try {
        renderCatalogo(listaCapsulas, 'Todas');
        const html = elementos.get('gridCapsulas').innerHTML;
        const ids = [...html.matchAll(/data-capsula="([^"]+)"/g)].map(coincidencia => coincidencia[1]);
        assert.deepEqual(ids, listaCapsulas.map(capsula => capsula.id));
        assert.equal(new Set(ids).size, listaCapsulas.length);
        assert.deepEqual(new Set(obtenerFormatos()), new Set(listaCapsulas.map(capsula => capsula.formato)));
        renderCatalogo([], 'Todas');
        assert.match(elementos.get('gridCapsulas').innerHTML, /No se encontraron cápsulas/);
    } finally {
        delete globalThis.document;
        delete globalThis.window;
    }
});

test('abrir una cápsula guarda su identificador de ruta en la URL', () => {
    prepararDocumento();
    try {
        assert.equal(verDetalleCapsula('programacion/git-github'), true);
        const url = new URL(window.location.href);
        assert.equal(url.searchParams.get('pagina'), 'capsula');
        assert.equal(url.searchParams.get('capsula'), 'programacion/git-github');
    } finally {
        delete globalThis.document;
        delete globalThis.window;
    }
});

test('todas las cápsulas obtienen su ID de la ruta sin declararlo manualmente', async () => {
    const archivos = (await listarArchivos(path.join(RAIZ, 'capsulas'))).filter(archivo => archivo.endsWith('.js'));
    assert.ok(archivos.length > 0);
    assert.equal(listaCapsulas.length, archivos.length);
    const ids = [];
    for (const archivo of archivos) {
        const original = (await import(pathToFileURL(archivo).href)).default;
        const ruta = path.relative(RAIZ, archivo).split(path.sep).join('/');
        assert.equal(Object.hasOwn(original, 'id'), false, `${ruta} no debe declarar id`);
        const id = generarIdCapsula(ruta);
        ids.push(id);
        assert.equal(obtenerCapsula(id)?.titulo, original.titulo, ruta);
    }
    assert.deepEqual(new Set(listaCapsulas.map(capsula => capsula.id)), new Set(ids));
    assert.equal(obtenerCapsula(1), undefined);
    assert.equal(obtenerCapsula('programacion/no-existe'), undefined);
});
