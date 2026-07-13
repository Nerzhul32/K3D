/* ========================================================================== 
   settings.js — Configuración central de empresa, cotizaciones y PDF.
   ========================================================================== */
K3D.settings = (function () {
  const DEFAULTS = {
    company: {
      name: "",
      email: "",
      phone: "",
      instagram: "",
      address: "",
      logoDataUrl: "",
    },
    pdf: {
      accentColor: "#00b06c",
      textColor: "#141414",
      softBackgroundColor: "#f6faf8",
      title: "Cotización de Impresión 3D",
      clientMessage:
        "Estimado(a) cliente, junto con saludar, enviamos la cotización solicitada para su proyecto de impresión 3D. Para iniciar el trabajo se requiere un abono del 50% del total. El saldo restante se paga al finalizar y entregar el trabajo.",
      visibility: {
        companyEmail: true,
        companyPhone: true,
        companyInstagram: true,
        companyAddress: false,
        clientContact: true,
        material: true,
        color: true,
        quantity: true,
        estimatedTime: true,
        priceBreakdown: true,
        clientMessage: true,
        footer: true,
      },
    },
    quotation: {
      defaultMultiplier: 2.5,
      depositPercentage: 50,
      validityDays: 7,
      autoRoundPrice: false,
      initialStatus: "cotizado",
    },
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function mergeDeep(base, saved) {
    if (!saved || typeof saved !== "object") return clone(base);
    const output = clone(base);
    Object.keys(saved).forEach((key) => {
      if (
        saved[key] && typeof saved[key] === "object" && !Array.isArray(saved[key]) &&
        output[key] && typeof output[key] === "object" && !Array.isArray(output[key])
      ) {
        output[key] = mergeDeep(output[key], saved[key]);
      } else if (saved[key] !== undefined) {
        output[key] = saved[key];
      }
    });
    return output;
  }

  function get() {
    return mergeDeep(DEFAULTS, K3D.storage.getSettings());
  }

  function save(nextSettings) {
    const normalized = mergeDeep(DEFAULTS, nextSettings);
    K3D.storage.saveSettings(normalized);
    return normalized;
  }

  function reset() {
    K3D.storage.resetSettings();
    return get();
  }

  return { DEFAULTS, get, save, reset };
})();
