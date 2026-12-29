export default {
  orden: 1,
  titulo: "Gobernanza, Calidad y Privacidad de Datos",
  area: "Datos, sistemas de información e inteligencia artificial",
  subtema: "Gobernanza y Privacidad de Datos",
  duracion: "11 minutos",
  nivel: "Intermedio",
  formato: "Lectura breve con apoyo visual y quiz",
  mostrarPortadaCatalogo: true,
  imagenPortada: "assets/visuales/bases-de-datos/gobernanza-datos.png",
  imagenAlt: "Portada UMA-TIC: Gobernanza, Calidad y Privacidad de Datos",
  urlAbrir: "capsulas/bases-de-datos/gobernanza_calidad_y_privacidad_de_datos/gobernanza_calidad_y_privacidad_de_datos.html",
  tags: [
    "Gobernanza de Datos",
    "Calidad",
    "Privacidad",
    "RGPD",
    "ARCO",
    "Linaje",
    "Data Owner",
    "Data Steward",
    "Anonimización",
    "Seudonimización",
    "Enmascaramiento"
  ],
  explicacion: "Aprende a gestionar el ciclo de vida de los datos con políticas claras, roles de custodia, métricas de calidad, anonimización y derechos ARCO / RGPD sin frenar la innovación organizacional.",
  objetivoAprendizaje: "Distinguir roles de gobernanza (Data Owner y Data Steward), dimensiones de calidad, linaje de datos y técnicas de protección (anonimización, seudonimización y enmascaramiento) para cumplir marcos normativos.",
  fundamentos: {
    resumen: [
      "La Gobernanza de Datos define quién tiene autoridad, responsabilidad y rendición de cuentas sobre los activos de información de una organización (DAMA International, 2017).",
      "La Privacidad y Protección de Datos (RGPD y leyes de protección de datos personales en Latinoamérica) exige licitud, finalidad específica, minimización de datos, transparencia y derechos ARCO."
    ],
    pilares: [
      { id: "roles", etiqueta: "Pilar 1 • Roles", titulo: "Data Owner vs. Data Steward", descripcion: "El Data Owner responde por el valor y riesgo del dominio; el Data Steward implementa reglas de calidad, definiciones y controles diarios." },
      { id: "linaje", etiqueta: "Pilar 2 • Trazabilidad", titulo: "Linaje y Catálogo de Datos", descripcion: "Rastrea de dónde provino un indicador, qué transformaciones sufrió y qué tableros o modelos dependen de él." },
      { id: "calidad", etiqueta: "Pilar 3 • Calidad", titulo: "Dimensiones de Calidad", descripcion: "Se mide mediante exactitud, completitud, consistencia, vigencia y unicidad." },
      { id: "privacidad", etiqueta: "Pilar 4 • Protección", titulo: "Anonimización vs. Seudonimización", descripcion: "La anonimización es irreversible; la seudonimización reemplaza identificadores por códigos reversibles bajo control." }
    ],
    tablaTecnicas: [
      { tecnica: "Enmascaramiento dinámico", reversible: "Depende del rol", riesgo: "Bajo en pantalla; requiere RBAC", uso: "Soporte al cliente (ej. últimos 4 dígitos)" },
      { tecnica: "Seudonimización (Token)", reversible: "Sí (con clave/mapeo)", riesgo: "Moderado si se filtra el mapeo", uso: "Analítica longitudinal y auditorías cruzadas" },
      { tecnica: "Anonimización / Agregación", reversible: "No (irreversible)", riesgo: "Muy bajo (con k-anonimato)", uso: "Reportes públicos y datasets abiertos" }
    ]
  },
  ejemplosReales: [
    { sector: "SALUD", titulo: "Desidentificación de expedientes clínicos", detalle: "Se eliminan nombres, CURP/NSS y direcciones exactas, y se agrupan edades antes de compartir datos con epidemiología." },
    { sector: "E-COMMERCE", titulo: "Minimización en checkout", detalle: "Solo se solicitan campos indispensables para facturación y envío." },
    { sector: "EDUCACIÓN SUPERIOR", titulo: "Glosario único de \"estudiante activo\"", detalle: "Un comité documenta la definición oficial y el linaje para evitar discrepancias entre áreas." },
    { sector: "BANCA", titulo: "Enmascaramiento dinámico", detalle: "Soporte visualiza XXXX-XXXX-4821; el acceso completo requiere autorización y bitácora." },
    { sector: "RETENCIÓN", titulo: "Caducidad automática y ARCO", detalle: "Logs no esenciales se purgan a los 90 días y las bajas propagan borrado o bloqueo legal." }
  ],
  simuladorClasificacion: {
    publico: {
      titulo: "Clasificación: Dato Público (Catálogo abierto y calendario académico)",
      riesgo: "Bajo",
      cifrado: "En tránsito (TLS) para integridad",
      acceso: "Abierto sin autenticación previa",
      retencion: "Según vigencia institucional"
    },
    interno: {
      titulo: "Clasificación: Uso Interno (Procedimientos, inventarios y métricas agregadas)",
      riesgo: "Medio",
      cifrado: "En tránsito y reposo recomendado",
      acceso: "Autenticación corporativa (SSO)",
      retencion: "Política de archivo departamental"
    },
    sensible: {
      titulo: "Clasificación: Personal / Sensible (Salud, biométricos, finanzas o menores)",
      riesgo: "Alto",
      cifrado: "Fuerte en tránsito y reposo + KMS",
      acceso: "Mínimo privilegio + MFA + bitácora",
      retencion: "Finalidad acotada y atención ARCO"
    }
  },
  actividades: {
    emparejamiento: [
      { id: "g-c1", texto: "Validar formato de correo y evitar duplicados.", pilar: "calidad" },
      { id: "g-c2", texto: "Solicitar solo campos indispensables para una constancia.", pilar: "privacidad" },
      { id: "g-c3", texto: "Mapear tablas origen y SQL del KPI de retención.", pilar: "linaje" },
      { id: "g-c4", texto: "Definir aprobadores de acceso y custodios del dominio.", pilar: "roles" }
    ],
    columnas: [
      { concepto: "Anonimización", definicion: "Transformación irreversible que impide vincular con una persona." },
      { concepto: "Principio de Menor Privilegio", definicion: "Otorgar únicamente los permisos necesarios para cumplir una función." },
      { concepto: "Retención de Datos", definicion: "Plazo definido para conservar, archivar o eliminar registros." }
    ],
    completarFrases: [
      { espacio: 1, respuesta: "minimizacion" },
      { espacio: 2, respuesta: "linaje" }
    ],
    verdaderoFalso: [
      { id: 1, respuesta: "F" },
      { id: 2, respuesta: "V" }
    ]
  },
  referenciasApa7: [
    "DAMA International. (2017). DAMA-DMBOK: Data management body of knowledge (2.ª ed.). Technics Publications.",
    "Ladley, J. (2019). Data governance: How to design, deploy, and sustain an effective data governance program (2.ª ed.). Academic Press.",
    "Parlamento Europeo y Consejo de la Unión Europea. (2016). Reglamento (UE) 2016/679 (RGPD). Diario Oficial de la Unión Europea."
  ],
  recursoHtml: `<div class="my-3 overflow-hidden rounded-xl border border-teal-200 bg-teal-50/40">
    <img src="assets/visuales/bases-de-datos/gobernanza-datos.png"
         alt="Portada UMA-TIC: Gobernanza, Calidad y Privacidad de Datos"
         class="w-full h-44 object-cover block">
  </div>
  <div class="text-center mt-2">
    <a href="capsulas/bases-de-datos/gobernanza_calidad_y_privacidad_de_datos/gobernanza_calidad_y_privacidad_de_datos.html"
       target="_blank" rel="noopener"
       class="inline-block bg-teal-700 hover:bg-teal-800 text-white font-medium text-sm px-5 py-2 rounded-lg transition">
      Abrir cápsula completa
    </a>
  </div>`,
  ejercicioPregunta: "¿Cuál es la diferencia esencial entre seudonimización y anonimización?",
  opciones: [
    "No hay diferencia; ambos términos son sinónimos legales exactos.",
    "La seudonimización conserva una clave/mapeo reversible, mientras que la anonimización busca irreversibilidad.",
    "La anonimización solo aplica a datos públicos y la seudonimización a bases SQL.",
    "La seudonimización elimina los datos de forma permanente sin posibilidad de auditoría."
  ],
  respuestaCorrecta: 1
};