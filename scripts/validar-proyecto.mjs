import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { generarCatalogo, listarArchivos, RAIZ } from './generar-catalogo.mjs';
import { validarEnlacesProyecto } from './rutas-locales.mjs';

try {
    const resultado = await generarCatalogo({ comprobar: true });
    const archivos = (await listarArchivos(RAIZ)).filter(archivo => /\.(js|mjs)$/.test(archivo));
    for (const archivo of archivos) {
        const comprobacion = spawnSync(process.execPath, ['--check', archivo], { encoding: 'utf8' });
        if (comprobacion.status !== 0) throw new Error(`Sintaxis inválida en ${path.relative(RAIZ, archivo)}:\n${comprobacion.stderr || comprobacion.error?.message}`);
    }
    await validarEnlacesProyecto(RAIZ);
    console.log(`Proyecto validado: ${resultado.cantidad} cápsulas, ${archivos.length} módulos JavaScript y enlaces locales correctos.`);
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
