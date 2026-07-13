/* ========================================================================== 
   storage.js — Persistencia local de trabajos, configuración y respaldos.
   ========================================================================== */
K3D.storage = (function () {
  const ORDERS_KEY = "kraken3d_orders";
  const COUNTER_KEY = "kraken3d_order_counter";
  const LAST_DOLAR_KEY = "kraken3d_last_dolar";
  const SETTINGS_KEY = "kraken3d_settings";
  const LAST_BACKUP_KEY = "kraken3d_last_backup";

  function safeParse(raw, fallback = null) {
    try { return raw ? JSON.parse(raw) : fallback; }
    catch (error) { console.error("Error interpretando datos locales:", error); return fallback; }
  }

  function getAllOrders() {
    return safeParse(localStorage.getItem(ORDERS_KEY), []);
  }

  function saveAllOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(Array.isArray(orders) ? orders : []));
  }

  function getNextId() {
    const current = parseInt(localStorage.getItem(COUNTER_KEY) || "0", 10);
    const next = current + 1;
    localStorage.setItem(COUNTER_KEY, String(next));
    return `K3D-${String(next).padStart(4, "0")}`;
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
    localStorage.setItem(LAST_DOLAR_KEY, JSON.stringify({ value, timestamp: new Date().toISOString() }));
  }

  function getLastValidDolar() {
    return safeParse(localStorage.getItem(LAST_DOLAR_KEY), null);
  }

  function getSettings() {
    return safeParse(localStorage.getItem(SETTINGS_KEY), null);
  }

  function saveSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  function resetSettings() {
    localStorage.removeItem(SETTINGS_KEY);
  }

  function getLastBackupDate() {
    return localStorage.getItem(LAST_BACKUP_KEY) || null;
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
        counter: parseInt(localStorage.getItem(COUNTER_KEY) || "0", 10),
        lastDolar: getLastValidDolar(),
      },
    };
    localStorage.setItem(LAST_BACKUP_KEY, timestamp);
    return backup;
  }

  function restoreBackup(backup) {
    if (!backup || !["Panel de gestión", "Kraken 3D"].includes(backup.app) || !backup.data || !Array.isArray(backup.data.orders)) {
      throw new Error("El archivo no es un respaldo válido del panel");
    }
    saveAllOrders(backup.data.orders);
    localStorage.setItem(COUNTER_KEY, String(Number.isFinite(backup.data.counter) ? backup.data.counter : backup.data.orders.length));
    if (backup.data.settings) saveSettings(backup.data.settings); else resetSettings();
    if (backup.data.lastDolar) localStorage.setItem(LAST_DOLAR_KEY, JSON.stringify(backup.data.lastDolar));
    else localStorage.removeItem(LAST_DOLAR_KEY);
    localStorage.setItem(LAST_BACKUP_KEY, new Date().toISOString());
  }

  function clearAllData() {
    localStorage.removeItem(ORDERS_KEY);
    localStorage.removeItem(COUNTER_KEY);
    localStorage.removeItem(LAST_DOLAR_KEY);
    localStorage.removeItem(LAST_BACKUP_KEY);
  }

  return {
    getAllOrders, saveAllOrders, createOrder, updateOrder, deleteOrder, getOrderById, getNextId,
    setLastValidDolar, getLastValidDolar,
    getSettings, saveSettings, resetSettings,
    getLastBackupDate, createBackup, restoreBackup, clearAllData,
  };
})();
