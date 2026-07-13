/* ==========================================================================
   storage.js — Capa de persistencia (localStorage por ahora).
   --------------------------------------------------------------------------
   Todas las lecturas/escrituras de "trabajos" pasan por aquí. El resto de
   la app (orders.js, dashboard.js, ui.js) nunca toca localStorage
   directamente — solo llama a estas funciones.

   Esto es intencional: el día que se quiera migrar a Supabase (o cualquier
   backend), solo hay que reescribir las funciones de este archivo para que
   hagan peticiones HTTP en vez de leer/escribir localStorage. El resto de
   la app no debería necesitar cambios.

   Namespace global: window.K3D.storage
   ========================================================================== */

K3D.storage = (function () {
  const ORDERS_KEY = "kraken3d_orders";
  const COUNTER_KEY = "kraken3d_order_counter";
  const LAST_DOLAR_KEY = "kraken3d_last_dolar"; // { value, timestamp }

  /** Devuelve todos los trabajos guardados, más recientes primero. */
  function getAllOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (error) {
      console.error("Error leyendo trabajos desde localStorage:", error);
      return [];
    }
  }

  function saveAllOrders(orders) {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error("Error guardando trabajos en localStorage:", error);
      // Se relanza a propósito: quien llama (ui.js) necesita enterarse de que
      // la escritura falló para poder mostrar "No se pudo guardar el trabajo"
      // en vez de asumir silenciosamente que todo salió bien.
      throw error;
    }
  }

  /** Genera el siguiente ID correlativo, ej: K3D-0001, K3D-0002... */
  function getNextId() {
    const current = parseInt(localStorage.getItem(COUNTER_KEY) || "0", 10);
    const next = current + 1;
    localStorage.setItem(COUNTER_KEY, String(next));
    return `K3D-${String(next).padStart(4, "0")}`;
  }

  /**
   * Crea y guarda un nuevo trabajo/cotización.
   * `orderData` no debe incluir id/estado/fechas — esos se generan aquí.
   */
  function createOrder(orderData) {
    const orders = getAllOrders();
    const now = new Date().toISOString();

    const order = {
      id: getNextId(),
      status: "cotizado",
      createdAt: now,
      updatedAt: now,
      ...orderData,
    };

    orders.unshift(order);
    saveAllOrders(orders);
    return order;
  }

  /** Aplica cambios parciales a un trabajo existente (ej: cambiar estado). */
  function updateOrder(id, changes) {
    const orders = getAllOrders();
    const index = orders.findIndex((order) => order.id === id);
    if (index === -1) return null;

    orders[index] = {
      ...orders[index],
      ...changes,
      updatedAt: new Date().toISOString(),
    };

    saveAllOrders(orders);
    return orders[index];
  }

  function deleteOrder(id) {
    const orders = getAllOrders().filter((order) => order.id !== id);
    saveAllOrders(orders);
  }

  function getOrderById(id) {
    return getAllOrders().find((order) => order.id === id) || null;
  }

  /**
   * Guarda el último valor de dólar obtenido con éxito desde la API, junto
   * con la hora en que se obtuvo. Se usa como respaldo cuando la API falla,
   * para nunca dejar al usuario sin ningún valor de referencia.
   */
  function setLastValidDolar(value) {
    try {
      localStorage.setItem(LAST_DOLAR_KEY, JSON.stringify({ value, timestamp: new Date().toISOString() }));
    } catch (error) {
      console.error("Error guardando el último dólar válido:", error);
    }
  }

  /** Devuelve { value, timestamp } del último dólar guardado, o null si nunca se guardó uno. */
  function getLastValidDolar() {
    try {
      const raw = localStorage.getItem(LAST_DOLAR_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.error("Error leyendo el último dólar guardado:", error);
      return null;
    }
  }

  return {
    getAllOrders,
    saveAllOrders,
    createOrder,
    updateOrder,
    deleteOrder,
    getOrderById,
    getNextId,
    setLastValidDolar,
    getLastValidDolar,
  };
})();
