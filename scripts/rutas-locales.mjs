import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// Se comprueba también como sitio de proyecto (/uma-tic/) para detectar rutas
// absolutas que funcionarían en localhost pero fallarían en GitHub Pages.
export function resolverRutaLocal(referencia, documento = 'index.html', prefijo = '/uma-tic/') {
    const valor = referencia.trim().replaceAll('&amp;', '&');
    if (!valor || valor.startsWith('#') || valor.startsWith('//') || /^[a-z][a-z\d+.-]*:/i.test(valor)) return null;
    if (valor.includes('${') || valor.includes('{{')) return null;
    const base = new URL(`${prefijo}${documento}`, 'https://uma-tic.invalid');
    const url = new URL(valor, base);
    if (!url.pathname.startsWith(prefijo)) throw new Error(`la ruta sale del sitio de GitHub Pages: ${referencia}`);
    let ruta = decodeURIComponent(url.pathname.slice(prefijo.length));
    if (!ruta || ruta.endsWith('/')) ruta += 'index.html';
    return ruta;
}

export async function inventario(raiz, prefijo = '') {
    const entradas = await readdir(path.join(raiz, prefijo), { withFileTypes: true });
    const grupos = await Promise.all(entradas.map(async entrada => {
        if (entrada.name.startsWith('.') || ['node_modules', 'coverage', '_site', 'dist'].includes(entrada.name)) return [];
        const relativa = path.posix.join(prefijo, entrada.name);
        if (entrada.isDirectory()) return inventario(raiz, relativa);
        return entrada.isFile() ? [relativa] : [];
    }));
    return grupos.flat().sort();
}

export function extraerReferencias(texto) {
    return [...texto.matchAll(/\b(?:src|href|poster)\s*=\s*["']([^"']*)["']/gi)].map(coincidencia => coincidencia[1]);
}

function comprobarReferencia(referencia, documento, archivos, errores, origen = documento) {
    try {
        const ruta = resolverRutaLocal(referencia, documento);
        if (ruta !== null && !archivos.has(ruta)) errores.push(`${origen}: no existe ${referencia} (resuelve a ${ruta}; revisa mayúsculas y minúsculas).`);
    } catch (error) {
        errores.push(`${origen}: ${error.message}`);
    }
}

export async function validarRecursosCapsulas(raiz, entradas) {
    const archivos = new Set(await inventario(raiz));
    const errores = [];
    function visitar(valor, origen, campo = '') {
        if (typeof valor === 'string') {
            extraerReferencias(valor).forEach(referencia => comprobarReferencia(referencia, 'index.html', archivos, errores, origen));
            if (['urlAbrir', 'imagenBanner', 'imagenPortada', 'url', 'src', 'href'].includes(campo)) comprobarReferencia(valor, 'index.html', archivos, errores, origen);
        } else if (Array.isArray(valor)) valor.forEach(elemento => visitar(elemento, origen));
        else if (valor && typeof valor === 'object') Object.entries(valor).forEach(([clave, elemento]) => visitar(elemento, origen, clave));
    }
    entradas.forEach(({ ruta, capsula }) => visitar(capsula, ruta));
    if (errores.length) throw new Error(errores.join('\n'));
}

export async function validarEnlacesProyecto(raiz) {
    const lista = await inventario(raiz);
    const archivos = new Set(lista);
    const errores = [];
    for (const archivo of lista) {
        if (!/\.(html|css|js)$/.test(archivo) || archivo.startsWith('tests/') || archivo.startsWith('scripts/')) continue;
        const texto = await readFile(path.join(raiz, archivo), 'utf8');
        if (archivo.endsWith('.html')) {
            extraerReferencias(texto).forEach(referencia => comprobarReferencia(referencia, archivo, archivos, errores));
            for (const coincidencia of texto.matchAll(/<meta\b[^>]*http-equiv=["']refresh["'][^>]*content=["'][^"']*?url=([^"']+)["']/gi)) comprobarReferencia(coincidencia[1], archivo, archivos, errores);
        } else if (archivo.endsWith('.css')) {
            for (const coincidencia of texto.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/gi)) comprobarReferencia(coincidencia[1], archivo, archivos, errores);
        } else {
            for (const coincidencia of texto.matchAll(/\b(?:from\s*|import\s*\(\s*|import\s*)["']([^"']+)["']/g)) {
                if (coincidencia[1].startsWith('.')) comprobarReferencia(coincidencia[1], archivo, archivos, errores);
            }
        }
    }
    if (errores.length) throw new Error(errores.join('\n'));
    return lista.length;
}
