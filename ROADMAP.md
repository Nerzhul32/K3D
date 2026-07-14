# ROADMAP

## Sprint 1 — Estabilidad visual y consistencia
- Resolver definitivamente el sistema de scroll.
- Eliminar reglas responsive duplicadas.
- Mantener una única fuente de verdad para `body`, `.app-shell`, `.main` y `.view`.
- Limpiar referencias visibles heredadas en UI y documentación.
- Ejecutar checklist manual en PC, notebook, tablet y celular.

## Sprint 2 — Resiliencia local y dependencias externas
- Mejorar mensajes y recuperación cuando `localStorage` esté lleno, bloqueado o no disponible.
- Manejar de forma explícita la ausencia de `jsPDF` o fallas de red.
- Revisar importación y restauración de respaldos con errores controlados.

## Sprint 3 — Accesibilidad y experiencia de uso
- Auditar labels, focos y ayudas en inputs, modal, drawer y botones.
- Ajustar navegación por teclado y estados `focus-visible`.
- Completar pruebas manuales del checklist de regresión con evidencia.

## Sprint 4 — Reducción de deuda técnica
- Documentar una futura separación de responsabilidades dentro de `ui.js`.
- Identificar cortes naturales para extraer render, eventos y estado compartido.
- Mantener el estado interno `en_impresion` sin exponerlo como etiqueta visible.

## Sprint 5 — Calidad y automatización
- Definir una base mínima de pruebas automatizadas.
- Cubrir persistencia, cálculo de cotizaciones y flujo de guardado.
- Evaluar un plan seguro para desacoplar el namespace global `K3D`.
