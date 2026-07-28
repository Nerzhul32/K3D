/* ========================================================================== 
   pdf.js — Generación configurable de cotizaciones mediante jsPDF.
   ========================================================================== */
K3D.pdf = (function () {
  function hexToRgb(hex, fallback) {
    const value = String(hex || "").replace("#", "").trim();
    if (!/^[0-9a-f]{6}$/i.test(value)) return fallback;
    return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
  }

  function getLogoDataUrl(imgEl, configuredLogo) {
    if (configuredLogo) return configuredLogo;
    if (!imgEl || !imgEl.complete || imgEl.naturalWidth === 0) return null;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = imgEl.naturalWidth;
      canvas.height = imgEl.naturalHeight;
      canvas.getContext("2d").drawImage(imgEl, 0, 0);
      return canvas.toDataURL("image/png");
    } catch (error) {
      console.warn("No se pudo leer el logo para el PDF:", error);
      return null;
    }
  }

  function drawCardBox(doc, x, y, width, height) {
    doc.setDrawColor(222, 222, 222);
    doc.setLineWidth(0.35);
    doc.roundedRect(x, y, width, height, 2.5, 2.5, "S");
    return y + 9;
  }

  function drawLabelValue(doc, x, y, label, value, textColor) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(140, 140, 140);
    doc.text(label.toUpperCase(), x, y);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...textColor);
    doc.text(String(value), x, y + 5);
  }

  function getPaymentBadgeText(status, depositPercentage) {
    if (status === "abono_recibido") return `ABONO ${depositPercentage}% RECIBIDO`;
    if (status === "entregado") return "PAGADO 100%";
    return null;
  }

  function exportQuotationPdf(order, logoImgEl) {
    const { jsPDF } = window.jspdf || {};
    if (!jsPDF) throw new Error("jsPDF no está disponible");

    const settings = K3D.settings.get();
    const company = settings.company;
    const pdfSettings = settings.pdf;
    const quotation = settings.quotation;
    const visibility = pdfSettings.visibility;
    const accent = hexToRgb(pdfSettings.accentColor, [0, 176, 108]);
    const textColor = hexToRgb(pdfSettings.textColor, [20, 20, 20]);
    const softColor = hexToRgb(pdfSettings.softBackgroundColor, [246, 250, 248]);
    const depositPercentage = Math.min(100, Math.max(0, Number(quotation.depositPercentage) || 0));

    const fmt = K3D.utils.formatCLP;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const marginX = 18;
    const contentWidth = pageWidth - marginX * 2;
    let cursorY = 22;
    const badgeText = getPaymentBadgeText(order.status, depositPercentage);

    const logoDataUrl = getLogoDataUrl(logoImgEl, company.logoDataUrl);
    if (logoDataUrl) {
      try { doc.addImage(logoDataUrl, undefined, marginX, cursorY - 8, 18, 18); } catch (error) { console.warn("Logo no compatible con jsPDF:", error); }
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(logoDataUrl ? 15 : 17);
    doc.setTextColor(...textColor);
    doc.text(company.name || "Empresa", logoDataUrl ? marginX + 24 : marginX, cursorY + 2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    doc.text(`Fecha: ${K3D.utils.formatDate(new Date().toISOString())}`, pageWidth - marginX, cursorY - 2, { align: "right" });
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...accent);
    doc.text(`Cotización válida por ${quotation.validityDays} días.`, pageWidth - marginX, cursorY + 3, { align: "right" });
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
    doc.setTextColor(...textColor);
    doc.text(pdfSettings.title || "Cotización", marginX, cursorY);

    if (badgeText) {
      doc.setFontSize(9);
      const badgeWidth = doc.getTextWidth(badgeText) + 10;
      const badgeX = pageWidth - marginX - badgeWidth;
      doc.setFillColor(...accent);
      doc.roundedRect(badgeX, cursorY - 6, badgeWidth, 8, 2, 2, "F");
      doc.setTextColor(255, 255, 255);
      doc.text(badgeText, badgeX + badgeWidth / 2, cursorY - 0.5, { align: "center" });
    }
    cursorY += 12;

    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(...textColor); doc.text("Datos del cliente", marginX, cursorY); cursorY += 5;
    const clientCardHeight = 22;
    let innerY = drawCardBox(doc, marginX, cursorY, contentWidth, clientCardHeight);
    drawLabelValue(doc, marginX + 8, innerY, "Cliente", order.client?.name || "—", textColor);
    if (visibility.clientContact) drawLabelValue(doc, marginX + 8 + contentWidth / 2, innerY, "Contacto", order.client?.contact || "—", textColor);
    cursorY += clientCardHeight + 10;

    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(...textColor); doc.text("Detalle del trabajo", marginX, cursorY); cursorY += 5;
    const descriptionLines = doc.splitTextToSize(order.job?.description || "—", contentWidth - 16);
    const detailItems = [];
    if (visibility.material) detailItems.push(["Material", order.job?.material || "—"]);
    if (visibility.color) detailItems.push(["Color", order.job?.color || "—"]);
    if (visibility.quantity) detailItems.push(["Cantidad", order.job?.quantity || "—"]);
    if (visibility.estimatedTime) detailItems.push(["Tiempo est.", order.job?.estimatedTime || "—"]);
    const descriptionHeight = descriptionLines.length * 4.6;
    const jobCardHeight = 14 + descriptionHeight + (detailItems.length ? 20 : 5);
    innerY = drawCardBox(doc, marginX, cursorY, contentWidth, jobCardHeight);
    doc.setFont("helvetica", "normal"); doc.setFontSize(8.5); doc.setTextColor(140, 140, 140); doc.text("DESCRIPCIÓN", marginX + 8, innerY);
    doc.setFontSize(9.5); doc.setTextColor(...textColor); doc.text(descriptionLines, marginX + 8, innerY + 5);
    if (detailItems.length) {
      const colWidth = contentWidth / detailItems.length;
      const rowY = innerY + descriptionHeight + 12;
      detailItems.forEach((item, index) => drawLabelValue(doc, marginX + 8 + colWidth * index, rowY, item[0], item[1], textColor));
    }
    cursorY += jobCardHeight + 10;

    doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(...textColor); doc.text("Resumen de precio", marginX, cursorY); cursorY += 5;
    const total = order.pricing?.finalPrice || 0;
    const abono = total * (depositPercentage / 100);
    const saldo = total - abono;
    const priceCardHeight = visibility.priceBreakdown ? 38 : 25;
    doc.setFillColor(...softColor); doc.setDrawColor(...accent); doc.setLineWidth(0.5); doc.roundedRect(marginX, cursorY, contentWidth, priceCardHeight, 3, 3, "FD");
    innerY = cursorY + 11;
    doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(90, 90, 90); doc.text("Precio final (total)", marginX + 8, innerY);
    doc.setFont("helvetica", "bold"); doc.setFontSize(21); doc.setTextColor(...textColor); doc.text(fmt(total), marginX + 8, innerY + 9);
    if (visibility.priceBreakdown) {
      doc.setDrawColor(215, 230, 224); doc.line(marginX + 8, innerY + 14, marginX + contentWidth - 8, innerY + 14);
      const breakdownY = innerY + 21;
      drawLabelValue(doc, marginX + 8, breakdownY, `Abono ${depositPercentage}% (inicio)`, fmt(abono), textColor);
      drawLabelValue(doc, marginX + 8 + contentWidth / 2, breakdownY, `Saldo ${100 - depositPercentage}% (entrega)`, fmt(saldo), textColor);
    }
    cursorY += priceCardHeight + 12;

    if (visibility.clientMessage && pdfSettings.clientMessage) {
      doc.setFont("helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(60, 60, 60);
      const messageLines = doc.splitTextToSize(pdfSettings.clientMessage, contentWidth);
      doc.text(messageLines, marginX, cursorY);
    }

    if (visibility.footer) {
      const footerY = doc.internal.pageSize.getHeight() - 20;
      doc.setDrawColor(230, 230, 230); doc.line(marginX, footerY - 6, pageWidth - marginX, footerY - 6);
      doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.setTextColor(...textColor); doc.text(company.name || "Empresa", marginX, footerY);
      const contacts = [];
      if (visibility.companyEmail && company.email) contacts.push(company.email);
      if (visibility.companyPhone && company.phone) contacts.push(company.phone);
      if (visibility.companyInstagram && company.instagram) contacts.push(company.instagram);
      if (visibility.companyAddress && company.address) contacts.push(company.address);
      if (contacts.length) { doc.setFont("helvetica", "normal"); doc.setFontSize(8.5); doc.setTextColor(130, 130, 130); doc.text(contacts.join("   ·   "), marginX, footerY + 5); }
    }

    const filename = `${(order.id || "cotizacion").toLowerCase()}.pdf`;
    const pdfUrl = URL.createObjectURL(doc.output("blob"));
    const previewWindow = window.open(pdfUrl, "_blank");
    const downloadLink = document.createElement("a");
    downloadLink.href = pdfUrl;
    downloadLink.download = filename;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    // La vista previa puede seguir leyendo el Blob mientras esté abierta.
    setTimeout(() => URL.revokeObjectURL(pdfUrl), 300000);
    return { filename, previewOpened: Boolean(previewWindow) };
  }

  return { exportQuotationPdf };
})();
