/* ==========================================================================
   app.js — Punto de entrada. Espera a que cargue el DOM y arranca la UI.
   Todos los demás módulos ya se registraron en window.K3D antes de este
   archivo (ver orden de <script> en index.html).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  K3D.ui.init();
});
