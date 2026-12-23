import test from 'node:test';
import assert from 'node:assert/strict';
import { filtrarCatalogo, normalizarTexto } from '../src/services/busqueda.js';

const areaSocial = 'Humanidades, ciencias sociales y formación ética';
const muestras = Object.freeze([
    Object.freeze({ id: 10, titulo: 'Git y GitHub', area: 'Programación', formato: 'Video', explicacion: 'Control de versiones', tags: ['ramas'] }),
    Object.freeze({ id: 11, titulo: 'Modelo relacional', area: 'Datos', formato: 'Infografía', explicacion: 'Claves primarias y foráneas', tags: ['SQL'] }),
    Object.freeze({ id: 12, titulo: 'Equidad', area: areaSocial, materia: 'Equidad', formato: 'Lectura', explicacion: 'Inclusión', tags: [] }),
    Object.freeze({ id: 13, titulo: 'Género', area: areaSocial, materia: 'Perspectiva de género', formato: 'Lectura', explicacion: 'Roles', tags: [] }),
    Object.freeze({ id: 14, titulo: 'Expresión', area: areaSocial, materia: 'Expresión oral y escrita', formato: 'Lectura', explicacion: 'Argumentación', tags: [] }),
    Object.freeze({ id: 15, titulo: 'Nuevo tema', area: areaSocial, materia: 'Materia nueva', formato: 'Quiz', explicacion: 'Otro contenido' })
]);

test('buscar acepta acentos, mayúsculas y espacios sin perder C++', () => {
    assert.equal(normalizarTexto('  PROGRAMACIÓN  '), 'programacion');
    assert.equal(normalizarTexto('C++'), 'c++');
    assert.deepEqual(filtrarCatalogo(muestras, { query: 'foraneas' }).map(c => c.id), [11]);
    assert.deepEqual(filtrarCatalogo(muestras, { query: ' SQL ' }).map(c => c.id), [11]);
    assert.deepEqual(filtrarCatalogo(muestras, { query: 'perspectiva de genero' }).map(c => c.id), [13]);
});

test('área, formato y búsqueda se aplican juntos', () => {
    assert.deepEqual(filtrarCatalogo(muestras, { area: 'Datos', formato: 'Infografía', query: 'SQL' }).map(c => c.id), [11]);
    assert.deepEqual(filtrarCatalogo(muestras, { area: 'Programación', formato: 'Infografía' }), []);
    assert.deepEqual(filtrarCatalogo(muestras, { query: 'tema inexistente' }), []);
});

test('la agrupación social conserva el catálogo original y acepta materias nuevas', () => {
    const ordenOriginal = muestras.map(c => c.id);
    assert.deepEqual(filtrarCatalogo(muestras, { area: areaSocial }).map(c => c.id), [13, 14, 12, 15]);
    assert.deepEqual(muestras.map(c => c.id), ordenOriginal);
    assert.deepEqual(filtrarCatalogo(muestras).map(c => c.id), ordenOriginal);
    assert.notEqual(filtrarCatalogo(muestras), muestras);
});

test('los IDs de ruta no cambian el orden editorial dentro de una materia social', () => {
    const capsulas = [
        { ...muestras[2], id: 'sociales/a', orden: 2 },
        { ...muestras[2], id: 'sociales/z', orden: 1 },
        { ...muestras[2], id: 'sociales/b', orden: 2 }
    ];
    assert.deepEqual(filtrarCatalogo(capsulas, { area: areaSocial }).map(capsula => capsula.id), [
        'sociales/z', 'sociales/a', 'sociales/b'
    ]);
});
