const capsulaSistemasErpCrm = {
    activar,
    titulo: "Sistemas Empresariales Integrados: ERP, CRM y Cadena de Suministro",
    imagenPortada: "assets/visuales/bases-de-datos/erp-vs-crm.png",
    mostrarPortadaCatalogo: true,
    imagenAlt: "Comparativa visual ERP vs CRM: procesos internos, finanzas e inventario frente a ventas y relación con clientes.",
    urlAbrir: "capsulas/bases-de-datos/sistemas-informacion/sistemas_de_informacion_erp_y_crm.html",
    area: "Datos, sistemas de información e inteligencia artificial",
    asignatura: "Sistemas de Información",
    resumenCorto: "Descubre cómo las organizaciones eliminan islas de información conectando finanzas, inventarios, logística y relación con clientes sobre una base de datos unificada.",
    objetivo: "Distinguir el alcance de los sistemas ERP, CRM y SCM y comprender cómo la integración de procesos evita silos de información en una organización.",
    duracion: "10 min",
    nivel: "Intermedio",
    formato: "Simulador interactivo y quiz",
    tags: ["Sistemas de Información", "ERP", "CRM", "SCM", "Integración", "Silos de información"],
    explicacion: "Cuando cada departamento de una organización opera con archivos o aplicaciones desconectadas, surgen contradicciones, retrasos y duplicidad de registros. Los sistemas empresariales integrados (ERP, CRM y SCM) conectan procesos clave sobre una base de datos unificada para que una misma transacción actualice de forma coherente las áreas involucradas.",
    recursoHtml: `<div id="unidad-uma-erp-crm" class="bg-gradient-to-br from-indigo-50 via-slate-50 to-rose-50/50 p-5 sm:p-6 rounded-2xl border-2 border-indigo-200 space-y-6 text-slate-800 shadow-inner">
        <div class="bg-white p-4 sm:p-5 rounded-xl border-l-4 border-indigo-600 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full">
                    1. De los "Silos de Información" a la Empresa Conectada
                </span>
                <span class="text-[11px] font-semibold text-slate-500">Sistemas empresariales integrados</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Cuando cada área opera de forma aislada, un pedido prometido sin verificar existencias reales provoca cancelaciones y retrabajos. Al integrar procesos, confirmar una orden valida stock, reserva inventario, emite factura y registra el movimiento en un flujo continuo.
            </p>
            <div class="overflow-hidden rounded-xl border border-indigo-200 bg-white p-2 shadow-sm">
                <img
                    src="assets/visuales/bases-de-datos/erp-vs-crm.png"
                    alt="Comparativa visual ERP vs CRM: procesos internos, finanzas e inventario frente a ventas y relación con clientes."
                    class="w-full max-h-64 object-contain rounded-lg block mx-auto"
                >
            </div>
            <div class="overflow-x-auto rounded-xl border border-slate-200">
                <table class="w-full text-left border-collapse text-xs">
                    <thead>
                        <tr class="bg-indigo-50 text-indigo-950">
                            <th class="p-2.5 font-bold">Sistema</th>
                            <th class="p-2.5 font-bold">Proceso Clave</th>
                            <th class="p-2.5 font-bold">Datos Principales</th>
                            <th class="p-2.5 font-bold">Valor Organizacional</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 bg-white">
                        <tr>
                            <td class="p-2.5 font-bold text-slate-900">ERP</td>
                            <td class="p-2.5">Finanzas, compras, nómina e inventario interno</td>
                            <td class="p-2.5">Órdenes de compra, pólizas contables, existencias</td>
                            <td class="p-2.5">Trazabilidad financiera y control operativo centralizado</td>
                        </tr>
                        <tr>
                            <td class="p-2.5 font-bold text-slate-900">CRM</td>
                            <td class="p-2.5">Prospección, ventas, campañas y atención al cliente</td>
                            <td class="p-2.5">Historial de contacto, cotizaciones, tickets de soporte</td>
                            <td class="p-2.5">Mayor retención de clientes y mejor seguimiento comercial</td>
                        </tr>
                        <tr>
                            <td class="p-2.5 font-bold text-slate-900">SCM</td>
                            <td class="p-2.5">Abastecimiento, manufactura y logística de entrega</td>
                            <td class="p-2.5">Tiempos de tránsito, lotes, capacidad de proveedores</td>
                            <td class="p-2.5">Reducción de quiebres de stock y entregas puntuales</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="bg-white p-4 sm:p-5 rounded-xl border border-indigo-200 shadow-sm space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                <h4 class="font-bold text-slate-900 text-sm sm:text-base">2. Explorador Interactivo de Sistemas Empresariales</h4>
                <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-sys-key="erp" id="btn-sys-erp" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 text-white transition">ERP</button>
                    <button type="button" data-sys-key="crm" id="btn-sys-crm" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-indigo-50 transition">CRM</button>
                    <button type="button" data-sys-key="scm" id="btn-sys-scm" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-indigo-50 transition">SCM</button>
                </div>
            </div>
            <div id="visor-sys-interactivo" class="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2">
                <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/25 text-indigo-200">PROCESOS INTERNOS • FINANZAS, RR. HH. Y PRODUCCIÓN</span>
                <h5 class="font-bold text-white text-sm">ERP (Enterprise Resource Planning)</h5>
                <p class="text-xs text-slate-300 leading-relaxed">Integra los procesos centrales de negocio (contabilidad, compras, inventarios, manufactura y nómina) sobre una base de datos compartida para ofrecer una visión única de la operación interna.</p>
                <pre class="bg-black/35 text-cyan-200 p-3 rounded-lg font-mono text-xs overflow-x-auto"><code>EVENTO ERP: { orden_compra: "OC-409", proveedor: "Insumos Norte", estado: "APROBADA_Y_CONTABILIZADA" }</code></pre>
            </div>
        </div>
    </div>`,
    ejercicioPregunta: "¿Cuál es el beneficio principal de integrar un sistema ERP con las áreas de ventas, almacén y finanzas?",
    opciones: [
        "Sustituir por completo las decisiones humanas y los procesos de control.",
        "Compartir información confiable en tiempo real entre áreas y evitar silos de datos.",
        "Reemplazar el seguimiento comercial y de atención personalizada a clientes."
    ],
    respuestaCorrecta: 1,
    retroalimentacionCorrecta: "¡Correcto! Centralizar datos y conectar procesos evita duplicidades y mantiene sincronizados inventarios, ventas y contabilidad.",
    retroalimentacionIncorrecta: "Revisa el rol de cada sistema: la integración evita silos de datos y sincroniza áreas operativas y financieras."
};

const sistemasDetalle = {
    erp: {
        badge: "PROCESOS INTERNOS • FINANZAS, RR. HH. Y PRODUCCIÓN",
        titulo: "ERP (Enterprise Resource Planning)",
        desc: "Integra los procesos centrales de negocio (contabilidad, compras, inventarios, manufactura y nómina) sobre una base de datos compartida para ofrecer una visión única de la operación interna.",
        evento: 'EVENTO ERP: { orden_compra: "OC-409", proveedor: "Insumos Norte", estado: "APROBADA_Y_CONTABILIZADA" }'
    },
    crm: {
        badge: "FRONT OFFICE • VENTAS, MARKETING Y SOPORTE",
        titulo: "CRM (Customer Relationship Management)",
        desc: "Centraliza el historial de prospectos, interacciones, cotizaciones y tickets de soporte para mejorar la retención, el servicio al cliente y la conversión comercial.",
        evento: 'EVENTO CRM: { cliente_id: "CL-882", canal: "Soporte", ticket: "TK-104", prioridad: "ALTA" }'
    },
    scm: {
        badge: "FLUJO DE MATERIALES • PROVEEDORES A ENTREGA FINAL",
        titulo: "SCM (Supply Chain Management)",
        desc: "Coordina el flujo de materias primas, producción, transporte y distribución entre la organización, sus proveedores y los centros logísticos.",
        evento: 'EVENTO SCM: { embarque: "SH-771", ruta: "CDMX -> MTY", stock_seguridad: "OK" }'
    }
};

function mostrarSistema(contenedor, clave) {
    const visor = contenedor.querySelector("#visor-sys-interactivo");
    const dato = sistemasDetalle[clave] || sistemasDetalle.erp;
    if (visor) {
        visor.innerHTML = `
            <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/25 text-indigo-200">${dato.badge}</span>
            <h5 class="font-bold text-white text-sm">${dato.titulo}</h5>
            <p class="text-xs text-slate-300 leading-relaxed">${dato.desc}</p>
            <pre class="bg-black/35 text-cyan-200 p-3 rounded-lg font-mono text-xs overflow-x-auto"><code>${dato.evento}</code></pre>
        `;
    }
    ["erp", "crm", "scm"].forEach((id) => {
        const btn = contenedor.querySelector(`#btn-sys-${id}`);
        if (!btn) return;
        btn.className = `px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            id === clave ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-800 hover:bg-indigo-50"
        }`;
    });
}

function activar(contenedor) {
    contenedor.querySelectorAll("[data-sys-key]").forEach((boton) => {
        boton.addEventListener("click", () => mostrarSistema(contenedor, boton.dataset.sysKey));
    });
}

export default capsulaSistemasErpCrm;
