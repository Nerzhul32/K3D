/* ========================================================================== 
   storage.js — Persistencia local de trabajos, configuración y respaldos.
   ========================================================================== */
K3D.storage = (function () {
  const STORAGE_PREFIX = "panel_gestion";
  const KEYS = {
    orders: `${STORAGE_PREFIX}_orders`,
    counter: `${STORAGE_PREFIX}_order_counter`,
    lastDolar: `${STORAGE_PREFIX}_last_dolar`,
    settings: `${STORAGE_PREFIX}_settings`,
    lastBackup: `${STORAGE_PREFIX}_last_backup`,
  };

  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error("Error leyendo datos desde localStorage:", error);
      return null;
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.error("Error guardando datos en localStorage:", error);
      return false;
    }
  }

  function safeRemoveItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error("Error eliminando datos de localStorage:", error);
      return false;
    }
  }

  function safeParse(raw, fallback = null) {
    try { return raw ? JSON.parse(raw) : fallback; }
    catch (error) { console.error("Error interpretando datos locales:", error); return fallback; }
  }

  function getAllOrders() {
    return safeParse(safeGetItem(KEYS.orders), []);
  }

  function saveAllOrders(orders) {
    safeSetItem(KEYS.orders, JSON.stringify(Array.isArray(orders) ? orders : []));
  }

  const ORDER_ID_PREFIX = "PG";

  function getNextId() {
    const current = parseInt(safeGetItem(KEYS.counter) || "0", 10);
    const next = current + 1;
    safeSetItem(KEYS.counter, String(next));
    return `${ORDER_ID_PREFIX}-${String(next).padStart(4, "0")}`;
  }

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

  function updateOrder(id, changes) {
    const orders = getAllOrders();
    const index = orders.findIndex((order) => order.id === id);
    if (index === -1) return null;
    orders[index] = { ...orders[index], ...changes, updatedAt: new Date().toISOString() };
    saveAllOrders(orders);
    return orders[index];
  }

  function deleteOrder(id) {
    saveAllOrders(getAllOrders().filter((order) => order.id !== id));
  }

  function getOrderById(id) {
    return getAllOrders().find((order) => order.id === id) || null;
  }

  function setLastValidDolar(value) {
    safeSetItem(KEYS.lastDolar, JSON.stringify({ value, timestamp: new Date().toISOString() }));
  }

  function getLastValidDolar() {
    return safeParse(safeGetItem(KEYS.lastDolar), null);
  }

  function getSettings() {
    return safeParse(safeGetItem(KEYS.settings), null);
  }

  function saveSettings(settings) {
    safeSetItem(KEYS.settings, JSON.stringify(settings ?? {}));
  }

  function resetSettings() {
    safeRemoveItem(KEYS.settings);
  }

  function getLastBackupDate() {
    return safeGetItem(KEYS.lastBackup) || null;
  }

  function createBackup() {
    const timestamp = new Date().toISOString();
    const backup = {
      app: "Panel de gestión",
      version: 1,
      exportedAt: timestamp,
      data: {
        orders: getAllOrders(),
        settings: getSettings(),
        counter: parseInt(safeGetItem(KEYS.counter) || "0", 10),
        lastDolar: getLastValidDolar(),
      },
    };
    safeSetItem(KEYS.lastBackup, timestamp);
    return backup;
  }

  function restoreBackup(backup) {
    if (!backup || typeof backup.app !== "string" || !backup.data || !Array.isArray(backup.data.orders)) {
      throw new Error("El archivo no es un respaldo válido del panel");
    }

    saveAllOrders(backup.data.orders);

    const parsedCounter = Number(backup.data.counter);
    safeSetItem(KEYS.counter, String(Number.isFinite(parsedCounter) ? parsedCounter : backup.data.orders.length));

    if (backup.data.settings) saveSettings(backup.data.settings);
    else resetSettings();

    if (backup.data.lastDolar) safeSetItem(KEYS.lastDolar, JSON.stringify(backup.data.lastDolar));
    else safeRemoveItem(KEYS.lastDolar);

    safeSetItem(KEYS.lastBackup, new Date().toISOString());
  }

  function clearAllData() {
    safeRemoveItem(KEYS.orders);
    safeRemoveItem(KEYS.counter);
    safeRemoveItem(KEYS.lastDolar);
    safeRemoveItem(KEYS.settings);
    safeRemoveItem(KEYS.lastBackup);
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
    getSettings,
    saveSettings,
    resetSettings,
    getLastBackupDate,
    createBackup,
    restoreBackup,
    clearAllData,
  };
})();
