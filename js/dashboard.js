/* ==========================================================================
   dashboard.js — Cálculo de métricas del panel principal.
   --------------------------------------------------------------------------
   Solo calcula números a partir de orders.js; no toca el DOM (eso lo hace
   ui.js). Así, mañana se puede reutilizar en otra vista o en un resumen
   exportable sin duplicar lógica.

   Namespace global: window.K3D.dashboard
   ========================================================================== */

K3D.dashboard = (function () {

  /** Métricas para las tarjetas del dashboard. */
  function computeMetrics() {
    const orders = K3D.orders.getAll();

    const pendingQuotes = orders.filter((o) => o.status === "cotizado").length;
    const printing = orders.filter((o) => o.status === "en_impresion").length;
    const readyForDelivery = orders.filter((o) => o.status === "listo_entrega").length;

    const deliveredThisMonth = orders.filter(
      (o) => o.status === "entregado" && K3D.utils.isSameMonth(o.updatedAt)
    );

    const incomeThisMonth = deliveredThisMonth.reduce(
      (sum, o) => sum + (o.pricing?.finalPrice || 0),
      0
    );

    return {
      pendingQuotes,
      printing,
      readyForDelivery,
      deliveredThisMonth: deliveredThisMonth.length,
      incomeThisMonth,
    };
  }

  /** Los N trabajos más recientes (ya vienen ordenados desc. desde storage). */
  function getLatestOrders(limit = 4) {
    return K3D.orders.getAll().slice(0, limit);
  }

  /**
   * "Actividad reciente" simple: se arma a partir de updatedAt de los
   * trabajos más recientemente tocados (creados o con cambio de estado).
   */
  function getRecentActivity(limit = 6) {
    const orders = [...K3D.orders.getAll()];
    orders.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    return orders.slice(0, limit).map((order) => ({
      id: order.id,
      clientName: order.client?.name || "Sin nombre",
      statusLabel: K3D.orders.getStatusInfo(order.status).label,
      statusColor: K3D.orders.getStatusInfo(order.status).color,
      timestamp: order.updatedAt,
    }));
  }

  return { computeMetrics, getLatestOrders, getRecentActivity };
})();
