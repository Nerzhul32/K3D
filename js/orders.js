/* ==========================================================================
   orders.js — Reglas de negocio sobre los trabajos/cotizaciones.
   --------------------------------------------------------------------------
   Se apoya en storage.js para leer/escribir, y agrega encima:
   - Catálogo de estados del flujo de trabajo.
   - Búsqueda global (usada por el buscador del dashboard).
   - Utilidades de filtrado para "Trabajos" e "Historial".

   Namespace global: window.K3D.orders
   ========================================================================== */

K3D.orders = (function () {

  // Catálogo de estados. El orden acá define el orden en los <select> de la UI.
  const STATUSES = [
    { key: "cotizado", label: "Cotizado", color: "#9aa3a8" },
    { key: "abono_recibido", label: "Abono recibido", color: "#ff8a4c" },
    { key: "en_impresion", label: "En producción", color: "#3aa0ff" },
    { key: "listo_entrega", label: "Listo para entrega", color: "#c792ea" },
    { key: "entregado", label: "Entregado", color: "#00e08a" },
    { key: "cancelado", label: "Cancelado", color: "#ff5d5d" },
  ];

  function getStatusInfo(key) {
    return STATUSES.find((status) => status.key === key) || STATUSES[0];
  }

  function getAll() {
    return K3D.storage.getAllOrders();
  }

  function getById(id) {
    return K3D.storage.getOrderById(id);
  }

  function create(orderData) {
    return K3D.storage.createOrder(orderData);
  }

  function updateStatus(id, status) {
    return K3D.storage.updateOrder(id, { status });
  }

  /** Elimina un trabajo definitivamente. Se usa siempre detrás de un modal de confirmación. */
  function remove(id) {
    return K3D.storage.deleteOrder(id);
  }

  /**
   * Búsqueda global. Compara el texto ingresado contra: ID, nombre del
   * cliente, descripción, material, color y la etiqueta del estado (para
    * que "En producción" encuentre los trabajos con status "en_impresion").
   * Coincidencia parcial, sin distinguir mayúsculas ni tildes.
   */
  function search(query) {
    const q = K3D.utils.normalize(query);
    if (!q) return [];

    return getAll().filter((order) => {
      const haystack = [
        order.id,
        order.client?.name,
        order.job?.description,
        order.job?.material,
        order.job?.color,
        `${order.job?.material || ""} ${order.job?.color || ""}`, // ej: "PLA Negro"
        getStatusInfo(order.status).label,
      ];

      return haystack.some((field) => K3D.utils.normalize(field).includes(q));
    });
  }

  /** Trabajos considerados "terminados" para el Historial. */
  function getFinishedOrders() {
    return getAll().filter((order) => order.status === "entregado" || order.status === "cancelado");
  }

  /**
   * Filtra el historial por texto (cliente/ID) y, opcionalmente, por una
   * fecha exacta (yyyy-mm-dd, tal como la entrega un <input type="date">).
   */
  function filterHistory(query, isoDate) {
    let orders = getFinishedOrders();

    if (query && query.trim() !== "") {
      const q = K3D.utils.normalize(query);
      orders = orders.filter(
        (order) =>
          K3D.utils.normalize(order.id).includes(q) ||
          K3D.utils.normalize(order.client?.name).includes(q)
      );
    }

    if (isoDate) {
      orders = orders.filter((order) => (order.createdAt || "").slice(0, 10) === isoDate);
    }

    return orders;
  }

  return {
    STATUSES,
    getStatusInfo,
    getAll,
    getById,
    create,
    updateStatus,
    remove,
    search,
    getFinishedOrders,
    filterHistory,
  };
})();
