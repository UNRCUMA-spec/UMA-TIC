import test from 'node:test';
import assert from 'node:assert/strict';
import { listaCapsulas, obtenerCapsula, obtenerFormatos } from '../src/services/catalogo.js';
import { verDetalleCapsula } from '../src/components/detalle-capsula.js';
import { renderCatalogo } from '../src/components/catalogo.js';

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
    globalThis.window = { location: { href: '' }, scrollTo() {} };
    return elementos;
}

test('todas las cápsulas del catálogo se abren con su módulo y vista', () => {
    const elementos = prepararDocumento();
    try {
        assert.ok(listaCapsulas.length > 0);
        for (const capsula of listaCapsulas) {
            assert.equal(obtenerCapsula(String(capsula.id)), capsula);
            verDetalleCapsula(capsula.id);
            if (capsula.urlAbrir) {
                assert.equal(window.location.href, capsula.urlAbrir);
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
        const ids = [...html.matchAll(/data-capsula="(\d+)"/g)].map(coincidencia => Number(coincidencia[1]));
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
