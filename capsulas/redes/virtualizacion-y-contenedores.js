export default {
  orden: 23,
  titulo: "Virtualización y Contenedores: Aislamiento de Entornos en Infraestructura Moderna",
  area: "Infraestructura, arquitectura, redes y ciberseguridad",
  duracion: "4 min",
  nivel: "Intermedio",
  formato: "Infografía",
  tags: ["Virtualización", "Contenedores", "Hipervisor", "Infraestructura"],
  explicacion:
    "En la infraestructura moderna, ejecutar cada servicio en un servidor físico dedicado desperdicia capacidad de CPU y memoria. Una máquina virtual (VM) emula un equipo completo mediante un hipervisor (Tipo 1 sobre hardware o Tipo 2 sobre un sistema operativo anfitrión) e incluye su propio sistema operativo invitado, brindando fuerte aislamiento pero mayor consumo de recursos. En cambio, los contenedores virtualizan a nivel del sistema operativo compartiendo el núcleo (kernel) del anfitrión mediante espacios de nombres y límites de recursos, logrando arranques rápidos, menor peso y mayor portabilidad.",
  recursoHtml: `<div class="bg-indigo-50 p-6 rounded-xl border border-indigo-200 text-center">
    <i class="fas fa-server text-5xl text-indigo-700 mb-3"></i>
    <h4 class="font-bold text-slate-800 text-base">VM vs. Contenedores</h4>
    <p class="text-xs text-slate-600 mt-2 font-mono">VM: Hardware -> Hipervisor -> Guest OS -> App | Contenedor: Hardware -> Host OS -> Motor -> App</p>
  </div>`,
  ejercicioPregunta:
    "¿Qué componente permite crear y gestionar múltiples máquinas virtuales sobre un servidor físico?",
  opciones: [
    "El cable de red cruzado",
    "El hipervisor",
    "El navegador web",
    "La tarjeta de sonido"
  ],
  respuestaCorrecta: 1
};