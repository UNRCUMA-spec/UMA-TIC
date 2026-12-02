import { listaCapsulas } from './catalogo-generado.js';

export { listaCapsulas };

export function obtenerCapsula(id) {
    return listaCapsulas.find(capsula => capsula.id === Number(id));
}

export function obtenerFormatos() {
    return [...new Set(listaCapsulas.map(capsula => capsula.formato))].sort((a, b) => a.localeCompare(b, 'es'));
}
