export default {
  orden: 2,
  titulo: "Sistemas de Información: ERP, CRM, SCM e Inteligencia de Negocios",
  area: "Datos, sistemas de información e inteligencia artificial",
  subtema: "Sistemas de Información y Arquitectura Empresarial",
  duracion: "14 minutos",
  nivel: "Intermedio",
  formato: "Lectura ampliada, simulador, 4 dinámicas y quiz de 5 preguntas",
  mostrarPortadaCatalogo: true,
  imagenPortada: "assets/visuales/bases-de-datos/sistemas-informacion-erp-crm-bi.png",
  imagenAlt: "Portada UMA-TIC: Sistemas de Información, ERP, CRM y BI",
  urlAbrir: "capsulas/bases-de-datos/sistemas_de_informacion_erp_crm_y_bi/sistemas_de_informacion_erp_crm_y_bi.html",
  tags: [
    "Sistemas de Información",
    "ERP",
    "CRM",
    "SCM",
    "BI",
    "ETL/ELT",
    "TPS",
    "MIS",
    "DSS",
    "APIs"
  ],
  explicacion: "Analiza cómo operan e interactúan los sistemas transaccionales (TPS), gerenciales (MIS), de soporte a decisiones (DSS), ERP, CRM, SCM y BI, evitando silos operativos mediante integración y gobierno.",
  objetivoAprendizaje: "Distinguir los niveles y plataformas de los sistemas de información, evaluar trade-offs de integración (APIs, ETL/ELT, MDM) y resolver escenarios de diagnóstico organizacional.",
  fundamentos: {
    niveles: [
      { nivel: "TPS", funcion: "Captura transacciones diarias de alta frecuencia (ventas, POS, inventario)." },
      { nivel: "MIS", funcion: "Consolida reportes periódicos y tableros operativos por área." },
      { nivel: "DSS / BI", funcion: "Modela escenarios, análisis multidimensional y soporte estratégico." }
    ],
    plataformas: ["ERP", "CRM", "SCM", "CDP / Data Warehouse"]
  },
  referenciasApa7: [
    "Laudon, K. C., & Laudon, J. P. (2022). Management information systems: Managing the digital firm (17.ª ed.). Pearson.",
    "Valacich, J., & Schneider, C. (2020). Information systems today: Managing in the digital world (8.ª ed.). Pearson.",
    " Kimball, R., & Ross, M. (2013). The data warehouse toolkit (3.ª ed.). Wiley."
  ],
  recursoHtml: `<div class="my-3 overflow-hidden rounded-xl border border-indigo-200 bg-indigo-50/40">
    <img src="assets/visuales/bases-de-datos/sistemas-informacion-erp-crm-bi.png"
         alt="Portada UMA-TIC: Sistemas de Información, ERP, CRM y BI"
         class="w-full h-44 object-cover block">
  </div>
  <div class="text-center mt-2">
    <a href="capsulas/bases-de-datos/sistemas_de_informacion_erp_crm_y_bi/sistemas_de_informacion_erp_crm_y_bi.html"
       target="_blank" rel="noopener"
       class="inline-block bg-indigo-700 hover:bg-indigo-800 text-white font-medium text-sm px-5 py-2 rounded-lg transition">
      Abrir cápsula completa
    </a>
  </div>`,
  ejercicioPregunta: "¿Qué combinación resuelve mejor la falta de sincronización entre ventas, inventario y reportes ejecutivos?",
  opciones: [
    "Hojas de cálculo desconectadas enviadas por correo cada semana.",
    "Integración de ERP/CRM/SCM mediante APIs y pipelines ETL/ELT hacia un almacén analítico.",
    "Duplicar manualmente la base de clientes en cada sucursal.",
    "Eliminar las bitácoras transaccionales para acelerar las consultas."
  ],
  respuestaCorrecta: 1
};