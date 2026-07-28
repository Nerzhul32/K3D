/* ==========================================================================
   utils.js — Utilidades compartidas por el resto de la app.
   Namespace global: window.K3D.utils
   ========================================================================== */

window.K3D = window.K3D || {};

K3D.utils = (function () {

  /** Formatea un número como CLP sin decimales. Ej: 14990 -> "$14.990" */
  function formatCLP(value) {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0,
    }).format(Math.round(value || 0));
  }

  /** Convierte una entrada CLP con puntos de miles a su valor numérico. */
  function parseCLP(value) {
    const digits = String(value ?? "").replace(/\D/g, "");
    return digits ? Number(digits) : NaN;
  }

  /** Da formato CLP a un input mientras se escribe: 12345 -> 12.345. */
  function formatCLPInput(input) {
    const value = parseCLP(input.value);
    input.value = Number.isFinite(value)
      ? new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 }).format(value)
      : "";
  }

  /**
   * Redondeo "comercial": sube al múltiplo de 500 más cercano y, si cae en
   * un número redondo (x000), lo ajusta a x990.
   * Ej: 9841 -> 9990 | 10132 -> 10500 | 14721 -> 14990
   */
  function roundToCommercialPrice(value) {
    let rounded = Math.ceil(value / 500) * 500;
    if (rounded % 1000 === 0) rounded -= 10;
    return rounded;
  }

  /** dd-mm-yyyy en español chileno. */
  function formatDate(isoString) {
    if (!isoString) return "—";
    return new Date(isoString).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }

  /** dd-mm-yyyy hh:mm */
  function formatDateTime(isoString) {
    if (!isoString) return "—";
    const d = new Date(isoString);
    return `${formatDate(isoString)} ${d.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" })}`;
  }

  /** Debounce simple, usado por el buscador global para no filtrar en cada tecla bruscamente. */
  function debounce(fn, delay) {
    let timer = null;
    return function debounced(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  /** Normaliza texto para comparar sin distinguir mayúsculas/tildes. */
  function normalize(str) {
    return (str ?? "")
      .toString()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  /** ¿La fecha ISO cae en el mismo mes/año que refDate (por defecto, hoy)? */
  function isSameMonth(isoString, refDate = new Date()) {
    if (!isoString) return false;
    const d = new Date(isoString);
    return d.getFullYear() === refDate.getFullYear() && d.getMonth() === refDate.getMonth();
  }

  /** Recorta un texto largo agregando "…" — usado para descripciones cortas en tarjetas. */
  function truncate(str, maxLength = 60) {
    const text = (str ?? "").toString();
    return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
  }

  /**
   * Valida que un valor sea un número utilizable (no NaN, no Infinity/-Infinity,
   * no negativo). Es la única fuente de verdad para "¿este número sirve?" en
   * toda la app — validación de formularios, estimador, precio final, etc.
   * `allowZero: true` acepta 0 como válido (por defecto no, porque precios y
   * cantidades en 0 no tienen sentido de negocio).
   */
  function isPositiveNumber(value, { allowZero = false } = {}) {
    const num = typeof value === "number" ? value : parseFloat(value);
    if (!isFinite(num)) return false; // cubre NaN, Infinity y -Infinity
    return allowZero ? num >= 0 : num > 0;
  }

  /**
   * Igual que isPositiveNumber, pero además exige que sea un número entero.
   * Se usa específicamente para "Cantidad": no tiene sentido de negocio
   * cotizar 2.5 unidades de una pieza impresa.
   */
  function isPositiveInteger(value) {
    const num = typeof value === "number" ? value : parseFloat(value);
    return isPositiveNumber(num) && Number.isInteger(num);
  }

  /**
   * Escapa HTML antes de insertar texto de usuario en innerHTML (nombre de
   * cliente, descripción, etc.). Sin esto, un nombre de cliente con un "<"
   * (ej: "Juan <juan@mail.com>") rompe el layout de la tarjeta, y en el peor
   * caso permite inyectar HTML/JS. Se apoya en el propio navegador
   * (textContent → innerHTML) en vez de una tabla de reemplazo manual, para
   * no tener que mantener esa lista y evitar errores de cobertura.
   */
  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  return {
    formatCLP,
    parseCLP,
    formatCLPInput,
    roundToCommercialPrice,
    formatDate,
    formatDateTime,
    debounce,
    normalize,
    isSameMonth,
    truncate,
    isPositiveNumber,
    isPositiveInteger,
    escapeHtml,
  };
})();
