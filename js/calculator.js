/* ==========================================================================
   calculator.js — Estimador de precios y dólar observado.
   --------------------------------------------------------------------------
   Lógica pura, sin tocar el DOM: solo cálculo y la llamada a la API del
   dólar. La UI (ui.js) es responsable de leer los inputs, llamar a estas
   funciones, y pintar el resultado.

   IMPORTANTE: este archivo entrega solo una REFERENCIA de precio. Nunca
   debe ser la fuente de verdad del precio final — eso es responsabilidad
   exclusiva del input "Precio final" que maneja ui.js/orders.js.

   Namespace global: window.K3D.calculator
   ========================================================================== */

K3D.calculator = (function () {
  const DOLAR_API_URL = "https://mindicador.cl/api/dolar";
  const DEFAULT_MULTIPLIER = 2.5;

  /**
   * Consulta el dólar observado en mindicador.cl.
   * Devuelve el valor numérico o lanza un error si falla (red, formato, etc.),
   * para que quien llame decida cómo mostrar el fallback manual.
   */
  async function fetchDolarObservado() {
    const response = await fetch(DOLAR_API_URL);
    if (!response.ok) {
      throw new Error(`Respuesta HTTP ${response.status}`);
    }

    const data = await response.json();
    const serie = data?.serie;

    if (!Array.isArray(serie) || serie.length === 0 || typeof serie[0].valor !== "number") {
      throw new Error("Formato de respuesta inesperado desde mindicador.cl");
    }

    return serie[0].valor;
  }

  /** precioEstimadoCLP = precioBambuUSD * multiplicador * dolarActual */
  function estimate(usdPrice, multiplier, dolarValue) {
    return usdPrice * multiplier * dolarValue;
  }

  return {
    DEFAULT_MULTIPLIER,
    fetchDolarObservado,
    estimate,
  };
})();
