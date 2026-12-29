export default {
  orden: 3,
  titulo: "Sistemas de Información: Ciclo de Vida, Seguridad y Continuidad (SDLC, IAM y DRP)",
  area: "Datos, sistemas de información e inteligencia artificial",
  subtema: "Ciclo de Vida, Seguridad y Continuidad Operativa en SI",
  duracion: "16 minutos",
  nivel: "Intermedio - Avanzado",
  formato: "Lectura ampliada, simulador, 5 dinámicas y quiz de 6 preguntas",
  mostrarPortadaCatalogo: true,
  imagenPortada: "assets/visuales/bases-de-datos/seguridad-ciclo-vida.png",
  imagenAlt: "Portada UMA-TIC: Sistemas de Información, SDLC, Seguridad y Continuidad",
  urlAbrir: "capsulas/bases-de-datos/seguridad_y_ciclo_de_vida/seguridad_y_ciclo_de_vida.html",
  tags: [
    "Sistemas de Información",
    "SDLC",
    "Seguridad de la Información",
    "IAM",
    "RBAC",
    "RPO/RTO",
    "DRP",
    "Respaldos 3-2-1",
    "Auditoría"
  ],
  explicacion: "Profundiza en cómo diseñar, asegurar, operar y recuperar Sistemas de Información empresariales mediante SDLC, control de accesos (IAM/RBAC), métricas de continuidad (RPO/RTO) y trazabilidad de auditoría.",
  objetivoAprendizaje: "Secuenciar el ciclo de vida de un SI, aplicar controles de seguridad preventiva y detectiva, calcular criterios de recuperación (RPO/RTO) y evaluar riesgos operativos.",
  fundamentos: {
    tradaCIA: ["Confidencialidad", "Integridad", "Disponibilidad"],
    continuidad: ["RPO (Pérdida máxima tolerable de datos)", "RTO (Tiempo máximo de recuperación)", "Regla de respaldo 3-2-1"]
  },
  referenciasApa7: [
    "Laudon, K. C., & Laudon, J. P. (2022). Management information systems: Managing the digital firm (17.ª ed.). Pearson.",
    "Pressman, R. S., & Maxim, B. R. (2020). Software engineering: A practitioner's approach (9.ª ed.). McGraw-Hill.",
    "Stallings, W., & Brown, L. (2018). Computer security: Principles and practice (4.ª ed.). Pearson."
  ],
  recursoHtml: `<div class="my-3 overflow-hidden rounded-xl border border-rose-200 bg-rose-50/40">
    <img src="assets/visuales/bases-de-datos/seguridad-ciclo-vida.png"
         alt="Portada UMA-TIC: Sistemas de Información, SDLC, Seguridad y Continuidad"
         class="w-full h-44 object-cover block">
  </div>
  <div class="text-center mt-2">
    <a href="capsulas/bases-de-datos/seguridad_y_ciclo_de_vida/seguridad_y_ciclo_de_vida.html"
       target="_blank" rel="noopener"
       class="inline-block bg-[#6B1D3A] hover:bg-[#4A1227] text-white font-medium text-sm px-5 py-2 rounded-lg transition">
      Abrir cápsula completa
    </a>
  </div>`,
  ejercicioPregunta: "¿Qué par de métricas define cuántos datos se pueden perder y cuánto tiempo puede estar caído un sistema crítico?",
  opciones: [
    "CPU y RAM.",
    "RPO (Recovery Point Objective) y RTO (Recovery Time Objective).",
    "HTML y CSS.",
    "DNS y SMTP."
  ],
  respuestaCorrecta: 1
};