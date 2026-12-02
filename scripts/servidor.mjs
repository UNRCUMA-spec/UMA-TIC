import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../', import.meta.url));
const posicionPuerto = process.argv.indexOf('--port');
const puerto = Number(posicionPuerto === -1 ? process.env.PORT || 4173 : process.argv[posicionPuerto + 1]);
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' };

const servidor = createServer(async (peticion, respuesta) => {
    try {
        const url = new URL(peticion.url, 'http://localhost');
        const segmentos = decodeURIComponent(url.pathname).split('/');
        if (segmentos.some(segmento => segmento.startsWith('.') || segmento === 'node_modules')) {
            respuesta.writeHead(403).end('Acceso denegado');
            return;
        }
        let archivo = path.resolve(raiz, `.${url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)}`);
        const relativa = path.relative(raiz, archivo);
        if (relativa.startsWith(`..${path.sep}`) || path.isAbsolute(relativa)) {
            respuesta.writeHead(403).end('Acceso denegado');
            return;
        }
        if ((await stat(archivo)).isDirectory()) archivo = path.join(archivo, 'index.html');
        const contenido = await readFile(archivo);
        respuesta.writeHead(200, { 'Content-Type': tipos[path.extname(archivo).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
        respuesta.end(peticion.method === 'HEAD' ? undefined : contenido);
    } catch (error) {
        respuesta.writeHead(error.code === 'ENOENT' || error.code === 'ENOTDIR' ? 404 : 500).end('Recurso no disponible');
    }
});

servidor.listen(puerto, '127.0.0.1', () => console.log(`UMA-TIC: http://127.0.0.1:${servidor.address().port}`));
