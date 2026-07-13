/* ==========================================================================
   pdf.js — Generación de la cotización en PDF (jsPDF).
   --------------------------------------------------------------------------
   Recibe un objeto `order` con la forma:
   {
     id, status,
     client: { name, contact },
     job: { description, material, color, quantity, estimatedTime, notes },
     pricing: { finalPrice },
   }
   y SIEMPRE usa `order.pricing.finalPrice` — nunca un precio estimado.
   El estado del trabajo (`order.status`) determina si se muestra un sello
   de "Abono 50% recibido" / "Pagado 100%" en el documento.

   Namespace global: window.K3D.pdf
   ========================================================================== */

K3D.pdf = (function () {
  // Datos de contacto de Kraken 3D — editar con los datos reales.
  const COMPANY_INFO = {
    name: "Kraken 3D",
    email: "contacto@kraken3d.cl",
    phone: "+56 9 1234 5678",
    instagram: "@kraken3d.cl",
  };

  const TEXT = {
    title: "Cotización de Impresión 3D",
    validity: "Cotización válida por 7 días.",
    clientMessage:
      "Estimado(a) cliente, junto con saludar, enviamos la cotización solicitada " +
      "para su proyecto de impresión 3D. Para iniciar el trabajo se requiere un " +
      "abono del 50% del total. El 50% restante se paga al finalizar y entregar el trabajo.",
  };

  /**
   * Convierte el <img> del logo a un dataURL PNG usando un canvas intermedio.
   *
   * LIMITACIÓN CONOCIDA: si la app se abre con doble clic (protocolo
   * file://) en vez de servirla con un servidor local, algunos navegadores
   * "manchan" (taint) el canvas por seguridad al dibujar una imagen local
   * ahí, y toDataURL() lanza un SecurityError. El catch de abajo ya lo
   * cubre: el PDF se genera igual, solo que sin el logo (usa el nombre de
   * la marca en texto). Si quieres el logo en el PDF de forma consistente,
   * sirve la carpeta con un servidor local simple, ej: `npx serve` o
   * `python -m http.server`, en vez de abrir index.html directamente.
   */
  function getLogoDataUrl(imgEl) {
    if (!imgEl || !imgEl.complete || imgEl.naturalWidth === 0) return null;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = imgEl.naturalWidth;
      canvas.height = imgEl.naturalHeight;
      canvas.getContext("2d").drawImage(imgEl, 0, 0);
      return canvas.toDataURL("image/png");
    } catch (error) {
      console.warn("No se pudo leer el logo para el PDF (¿se abrió con file://? proba sirviéndola con un servidor local):", error);
      return null;
    }
  }

  function drawCardBox(doc, x, y, width, height) {
    doc.setDrawColor(222, 222, 222);
    doc.setLineWidth(0.35);
    doc.roundedRect(x, y, width, height, 2.5, 2.5, "S");
    return y + 9;
  }

  function drawLabelValue(doc, x, y, label, value) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(140, 140, 140);
    doc.text(label.toUpperCase(), x, y);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(25, 25, 25);
    doc.text(String(value), x, y + 5);
  }

  /** Sello de pago según el estado del trabajo en el flujo. */
  function getPaymentBadgeText(status) {
    if (status === "abono_recibido") return "ABONO 50% RECIBIDO";
    if (status === "entregado") return "PAGADO 100%";
    return null;
  }

  /** Genera y descarga el PDF de la cotización/trabajo dado. */
  function exportQuotationPdf(order, logoImgEl) {
    const { jsPDF } = window.jspdf || {};
    if (!jsPDF) throw new Error("jsPDF no está disponible");

    const fmt = K3D.utils.formatCLP;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const marginX = 18;
    const contentWidth = pageWidth - marginX * 2;
    let cursorY = 22;

    const accent = [0, 176, 108];
    const badgeText = getPaymentBadgeText(order.status);

    /* --- Encabezado: logo + marca, fecha, validez, ID -------------------- */
    const logoDataUrl = getLogoDataUrl(logoImgEl);
    if (logoDataUrl) {
      doc.addImage(logoDataUrl, "PNG", marginX, cursorY - 8, 18, 18);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.setTextColor(20, 20, 20);
      doc.text(COMPANY_INFO.name, marginX + 24, cursorY + 2);
    } else {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(17);
      doc.setTextColor(20, 20, 20);
      doc.text(COMPANY_INFO.name, marginX, cursorY + 2);
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(`Fecha: ${K3D.utils.formatDate(new Date().toISOString())}`, pageWidth - marginX, cursorY - 2, { align: "right" });
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...accent);
    doc.text(TEXT.validity, pageWidth - marginX, cursorY + 3, { align: "right" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(150, 150, 150);
    doc.text(order.id || "BORRADOR", pageWidth - marginX, cursorY + 8, { align: "right" });

    cursorY += 18;
    doc.setFillColor(...accent);
    doc.rect(marginX, cursorY, 10, 1.4, "F");
    cursorY += 6;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.setTextColor(20, 20, 20);
    doc.text(TEXT.title, marginX, cursorY);

    if (badgeText) {
      doc.setFontSize(9);
      const badgeWidth = doc.getTextWidth(badgeText) + 10;
      const badgeX = pageWidth - marginX - badgeWidth;
      doc.setFillColor(...accent);
      doc.roundedRect(badgeX, cursorY - 6, badgeWidth, 8, 2, 2, "F");
      doc.setFont("helvetica", "bold");
      doc.setTextColor(6, 33, 20);
      doc.text(badgeText, badgeX + badgeWidth / 2, cursorY - 0.5, { align: "center" });
    }
    cursorY += 12;

    /* --- Tarjeta: datos del cliente --------------------------------------- */
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 20, 20);
    doc.text("Datos del cliente", marginX, cursorY);
    cursorY += 5;

    const clientCardHeight = 22;
    let innerY = drawCardBox(doc, marginX, cursorY, contentWidth, clientCardHeight);
    const halfWidth = contentWidth / 2;
    drawLabelValue(doc, marginX + 8, innerY, "Cliente", order.client?.name || "—");
    drawLabelValue(doc, marginX + 8 + halfWidth, innerY, "Contacto", order.client?.contact || "—");
    cursorY += clientCardHeight + 10;

    /* --- Tarjeta: detalle del trabajo -------------------------------------- */
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 20, 20);
    doc.text("Detalle del trabajo", marginX, cursorY);
    cursorY += 5;

    doc.setFontSize(9.5);
    const descriptionLines = doc.splitTextToSize(order.job?.description || "—", contentWidth - 16);
    const descriptionHeight = descriptionLines.length * 4.6;
    const jobCardHeight = 14 + descriptionHeight + 20;

    innerY = drawCardBox(doc, marginX, cursorY, contentWidth, jobCardHeight);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(140, 140, 140);
    doc.text("DESCRIPCIÓN", marginX + 8, innerY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(40, 40, 40);
    doc.text(descriptionLines, marginX + 8, innerY + 5);

    const jobRowY = innerY + descriptionHeight + 12;
    const colWidth = contentWidth / 4;
    drawLabelValue(doc, marginX + 8, jobRowY, "Material", order.job?.material || "—");
    drawLabelValue(doc, marginX + 8 + colWidth, jobRowY, "Color", order.job?.color || "—");
    drawLabelValue(doc, marginX + 8 + colWidth * 2, jobRowY, "Cantidad", order.job?.quantity || "—");
    drawLabelValue(doc, marginX + 8 + colWidth * 3, jobRowY, "Tiempo est.", order.job?.estimatedTime || "—");

    cursorY += jobCardHeight + 10;

    /* --- Tarjeta: resumen de precio (Total / Abono 50% / Saldo 50%) ------- */
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 20, 20);
    doc.text("Resumen de precio", marginX, cursorY);
    cursorY += 5;

    const total = order.pricing?.finalPrice || 0;
    const abono = total / 2;
    const saldo = total - abono;
    const abonoCovered = ["abono_recibido", "en_impresion", "listo_entrega", "entregado"].includes(order.status);
    const saldoCovered = order.status === "entregado";

    const priceCardHeight = 38;
    doc.setFillColor(246, 250, 248);
    doc.setDrawColor(...accent);
    doc.setLineWidth(0.5);
    doc.roundedRect(marginX, cursorY, contentWidth, priceCardHeight, 3, 3, "FD");

    innerY = cursorY + 11;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(90, 90, 90);
    doc.text("Precio final (total)", marginX + 8, innerY);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(21);
    doc.setTextColor(20, 20, 20);
    doc.text(fmt(total), marginX + 8, innerY + 9);

    doc.setDrawColor(215, 230, 224);
    doc.setLineWidth(0.3);
    doc.line(marginX + 8, innerY + 14, marginX + contentWidth - 8, innerY + 14);

    const breakdownY = innerY + 21;
    const breakdownColWidth = contentWidth / 2;
    drawLabelValue(doc, marginX + 8, breakdownY, `Abono 50% (inicio)${abonoCovered ? " — pagado" : ""}`, fmt(abono));
    drawLabelValue(doc, marginX + 8 + breakdownColWidth, breakdownY, `Saldo final 50% (entrega)${saldoCovered ? " — pagado" : ""}`, fmt(saldo));

    cursorY += priceCardHeight + 12;

    /* --- Texto para el cliente ---------------------------------------------- */
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const messageLines = doc.splitTextToSize(TEXT.clientMessage, contentWidth);
    doc.text(messageLines, marginX, cursorY);
    cursorY += messageLines.length * 5 + 14;

    /* --- Footer ---------------------------------------------------------------- */
    const footerY = doc.internal.pageSize.getHeight() - 20;
    doc.setDrawColor(230, 230, 230);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 6, pageWidth - marginX, footerY - 6);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(40, 40, 40);
    doc.text(COMPANY_INFO.name, marginX, footerY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(130, 130, 130);
    doc.text(`${COMPANY_INFO.email}   ·   ${COMPANY_INFO.phone}   ·   ${COMPANY_INFO.instagram}`, marginX, footerY + 5);

    doc.save(`${(order.id || "kraken3d-cotizacion").toLowerCase()}.pdf`);
  }

  return { exportQuotationPdf, COMPANY_INFO, TEXT };
})();
