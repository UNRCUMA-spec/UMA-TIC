import { listaCapsulas } from './catalogo-generado.js';

export { listaCapsulas };

export function obtenerCapsula(id) {
    // Los botones entregan el ID de ruta como texto, igual que el catálogo.
    return listaCapsulas.find(capsula => capsula.id === id);
}

export function obtenerFormatos() {
    return [...new Set(listaCapsulas.map(capsula => capsula.formato))].sort((a, b) => a.localeCompare(b, 'es'));
}
