const capsulaPropiedadesAcid = {
    activar,
    orden: 205,
    titulo: "Propiedades ACID en Bases de Datos: Atomicidad, Consistencia, Aislamiento y Durabilidad",
    imagenPortada: "assets/visuales/bases-de-datos/propiedades-acid.png",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Infografía Propiedades ACID en transacciones SQL: Atomicidad, Consistencia, Aislamiento y Durabilidad con flujo BEGIN y COMMIT.",
    urlAbrir: "capsulas/bases-de-datos/propiedades-acid/propiedades-acid.html",
    area: "Datos, sistemas de información e inteligencia artificial",
    asignatura: "Bases de Datos",
    resumenCorto: "Comprende las propiedades ACID en bases de datos relacionales y cómo protegen las transacciones con BEGIN TRANSACTION, COMMIT y ROLLBACK.",
    objetivo: "Dominar las propiedades ACID (Atomicidad, Consistencia, Aislamiento y Durabilidad) y su aplicación en el control de transacciones y concurrencia.",
    autores: "Equipo Académico UMA-TIC / Prácticas Profesionales LTIC - UNRC",
    entidad: "Universidad Nacional Rosario Castellanos (UNRC)",
    licencia: "Uso educativo libre y no comercial citando la fuente (UMA-TIC - UNRC).",
    duracion: "10 min",
    nivel: "Intermedio",
    formato: "Simulador interactivo y quiz",
    tags: ["Bases de Datos", "Propiedades ACID", "Atomicidad", "Consistencia", "Aislamiento", "Durabilidad"],
    explicacion: "Las Propiedades ACID definen las garantías fundamentales que un Sistema Gestor de Base de Datos (SGBD) ofrece para que las transacciones se ejecuten de forma confiable: Atomicidad, Consistencia, Aislamiento y Durabilidad.",
    recursoHtml: `<div id="unidad-uma-acid" class="bg-gradient-to-br from-purple-50 via-slate-50 to-rose-50/40 p-5 sm:p-6 rounded-2xl border-2 border-purple-200 space-y-6 text-slate-800 shadow-inner">
        <div class="bg-white p-4 sm:p-5 rounded-xl border-l-4 border-purple-700 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-purple-100 text-purple-900 px-2.5 py-0.5 rounded-full">
                    1. Propiedades ACID
                </span>
                <span class="text-[11px] font-semibold text-slate-500">Bases de Datos • 10 min</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Las Propiedades ACID garantizan que cada transacción sea confiable: Atomicidad (todo o nada), Consistencia (reglas e integridad), Aislamiento (control de concurrencia) y Durabilidad (persistencia tras COMMIT).
            </p>
            <div class="overflow-hidden rounded-xl border border-purple-200 bg-slate-950 p-2 shadow-sm">
                <img
                    src="assets/visuales/bases-de-datos/propiedades-acid.png"
                    alt="Infografía Propiedades ACID en transacciones SQL: Atomicidad, Consistencia, Aislamiento y Durabilidad con flujo BEGIN y COMMIT."
                    class="w-full max-h-64 object-contain rounded-lg block mx-auto"
                >
            </div>
        </div>

        <div class="bg-white p-4 sm:p-5 rounded-xl border border-purple-200 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h4 class="font-bold text-slate-900 text-sm sm:text-base">2. Simulador de Transacción (BEGIN, COMMIT y ROLLBACK)</h4>
                <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-tx-step="inicio" id="btn-uma-tx-inicio" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-700 text-white transition">BEGIN TX</button>
                    <button type="button" data-tx-step="commit" id="btn-uma-tx-commit" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">COMMIT</button>
                    <button type="button" data-tx-step="rollback" id="btn-uma-tx-rollback" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-purple-50 transition">ROLLBACK</button>
                </div>
            </div>
            <div id="visor-uma-tx-estado" class="text-xs font-bold text-purple-800">Transacción activa en progreso...</div>
            <pre id="visor-uma-tx-sql" class="bg-slate-900 text-purple-200 p-3 rounded-xl font-mono text-xs overflow-x-auto"><code>BEGIN TRANSACTION;
UPDATE Cuentas SET Saldo = Saldo - 2500 WHERE Id_Cuenta = 'CTA-101';
UPDATE Cuentas SET Saldo = Saldo + 2500 WHERE Id_Cuenta = 'CTA-202';</code></pre>
        </div>
    </div>`,
    ejercicioPregunta: "¿Qué propiedad ACID asegura que una transacción se ejecute por completo o se revierta sin dejar cambios parciales si ocurre un fallo?",
    opciones: [
        "Atomicidad",
        "Normalización",
        "Indexación"
    ],
    respuestaCorrecta: 0,
    retroalimentacionCorrecta: "¡Correcto! La Atomicidad garantiza el principio de todo o nada en cada transacción.",
    retroalimentacionIncorrecta: "Revisa las Propiedades ACID: deshacer cambios parciales ante un fallo corresponde a la Atomicidad."
};

const estadosTransaccionUma = {
    inicio: {
        estado: "Transacción activa en progreso...",
        colorClass: "text-xs font-bold text-purple-800",
        sql: "BEGIN TRANSACTION;\nUPDATE Cuentas SET Saldo = Saldo - 2500 WHERE Id_Cuenta = 'CTA-101';\nUPDATE Cuentas SET Saldo = Saldo + 2500 WHERE Id_Cuenta = 'CTA-202';"
    },
    commit: {
        estado: "COMMIT ejecutado: saldos actualizados y persistidos en disco.",
        colorClass: "text-xs font-bold text-emerald-700",
        sql: "BEGIN TRANSACTION;\nUPDATE Cuentas SET Saldo = Saldo - 2500 WHERE Id_Cuenta = 'CTA-101';\nUPDATE Cuentas SET Saldo = Saldo + 2500 WHERE Id_Cuenta = 'CTA-202';\nCOMMIT;"
    },
    rollback: {
        estado: "Falla detectada: ROLLBACK revirtió todos los cambios.",
        colorClass: "text-xs font-bold text-rose-700",
        sql: "BEGIN TRANSACTION;\nUPDATE Cuentas SET Saldo = Saldo - 2500 WHERE Id_Cuenta = 'CTA-101';\n-- Error de conexión antes del abono\nROLLBACK;"
    }
};

function cambiarPasoTransaccion(contenedor, paso) {
    const dato = estadosTransaccionUma[paso] || estadosTransaccionUma.inicio;
    const estadoEl = contenedor.querySelector("#visor-uma-tx-estado");
    const sqlEl = contenedor.querySelector("#visor-uma-tx-sql");

    if (estadoEl) {
        estadoEl.textContent = dato.estado;
        estadoEl.className = dato.colorClass;
    }
    if (sqlEl) {
        sqlEl.innerHTML = `<code>${dato.sql}</code>`;
    }
    ["inicio", "commit", "rollback"].forEach((k) => {
        const btn = contenedor.querySelector(`#btn-uma-tx-${k}`);
        if (!btn) return;
        btn.className = `px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            k === paso ? "bg-purple-700 text-white" : "bg-slate-100 text-slate-800 hover:bg-purple-50"
        }`;
    });
}

function activar(contenedor) {
    contenedor.querySelectorAll("[data-tx-step]").forEach((boton) => {
        boton.addEventListener("click", () => cambiarPasoTransaccion(contenedor, boton.dataset.txStep));
    });
}

export default capsulaPropiedadesAcid;