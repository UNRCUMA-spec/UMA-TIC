import test from 'node:test';
import assert from 'node:assert/strict';
import { crearUrlRuta, leerRuta } from '../src/core/navegacion.js';

test('serializa la página y los filtros del catálogo como una URL compartible', () => {
    const url = crearUrlRuta('https://uma-tic.invalid/uma-tic/?origen=prueba#anterior', {
        pagina: 'catalogo',
        area: 'Programación y desarrollo de software',
        formato: 'Lectura breve con apoyo visual',
        query: 'Git y C++'
    });

    assert.equal(url.pathname, '/uma-tic/');
    assert.equal(url.searchParams.get('pagina'), 'catalogo');
    assert.equal(url.searchParams.get('area'), 'Programación y desarrollo de software');
    assert.equal(url.searchParams.get('formato'), 'Lectura breve con apoyo visual');
    assert.equal(url.searchParams.get('q'), 'Git y C++');
    assert.equal(url.searchParams.get('origen'), 'prueba');
    assert.equal(url.hash, '');
    assert.deepEqual(leerRuta(url.href), {
        pagina: 'catalogo',
        capsulaId: null,
        area: 'Programación y desarrollo de software',
        formato: 'Lectura breve con apoyo visual',
        query: 'Git y C++'
    });
});

test('recupera enlaces directos a cápsulas y mantiene compatibilidad con el filtro social anterior', () => {
    assert.deepEqual(leerRuta('https://uma-tic.invalid/?pagina=capsula&capsula=programacion/git-github'), {
        pagina: 'capsula',
        capsulaId: 'programacion/git-github',
        area: 'Todas',
        formato: 'Todos',
        query: ''
    });
    assert.deepEqual(leerRuta('https://uma-tic.invalid/?area=sociales'), {
        pagina: 'catalogo',
        capsulaId: null,
        area: 'Humanidades, ciencias sociales y formación ética',
        formato: 'Todos',
        query: ''
    });
});

test('al salir del catálogo limpia sus filtros y una ruta de cápsula necesita ID', () => {
    const url = crearUrlRuta('https://uma-tic.invalid/?area=Datos&q=SQL&formato=Video#ancla', {
        pagina: 'inicio'
    });
    assert.equal(url.searchParams.get('pagina'), 'inicio');
    assert.equal(url.searchParams.has('area'), false);
    assert.equal(url.searchParams.has('q'), false);
    assert.equal(url.searchParams.has('formato'), false);
    assert.equal(leerRuta('https://uma-tic.invalid/?pagina=capsula').pagina, 'catalogo');
});
