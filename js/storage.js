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

  function buildStorageError(action, originalError) {
    const isQuotaError =
      originalError?.name === "QuotaExceededError" ||
      originalError?.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      originalError?.code === 22 ||
      originalError?.code === 1014;

    const error = new Error(
      isQuotaError
        ? "No se pudo completar la operación porque el almacenamiento local está lleno."
        : "No se pudo acceder al almacenamiento local del navegador."
    );

    error.name = "StorageError";
    error.code = isQuotaError ? "storage_quota_exceeded" : "storage_unavailable";
    error.action = action;
    error.cause = originalError;
    return error;
  }

  function safeGetItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error("Error leyendo datos desde localStorage:", error);
      throw buildStorageError("read", error);
    }
  }

  function safeSetItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error("Error guardando datos en localStorage:", error);
      throw buildStorageError("write", error);
    }
  }

  function safeRemoveItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("Error eliminando datos de localStorage:", error);
      throw buildStorageError("remove", error);
    }
  }

  function safeParse(raw, fallback = null) {
    try { return raw ? JSON.parse(raw) : fallback; }
    catch (error) { console.error("Error interpretando datos locales:", error); return fallback; }
  }

  function getAllOrders() {
    try {
      return safeParse(safeGetItem(KEYS.orders), []);
    } catch (error) {
      console.error("No se pudieron leer los trabajos guardados:", error);
      return [];
    }
  }

  function saveAllOrders(orders) {
    safeSetItem(KEYS.orders, JSON.stringify(Array.isArray(orders) ? orders : []));
  }

  const ORDER_ID_PREFIX = "PG";

  function getNextId() {
    let current = 0;
    try {
      current = parseInt(safeGetItem(KEYS.counter) || "0", 10);
    } catch (error) {
      console.error("No se pudo leer el contador de trabajos:", error);
    }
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
    try {
      return safeParse(safeGetItem(KEYS.lastDolar), null);
    } catch (error) {
      console.error("No se pudo leer el último valor de dólar guardado:", error);
      return null;
    }
  }

  function getSettings() {
    try {
      return safeParse(safeGetItem(KEYS.settings), null);
    } catch (error) {
      console.error("No se pudo leer la configuración guardada:", error);
      return null;
    }
  }

  function saveSettings(settings) {
    safeSetItem(KEYS.settings, JSON.stringify(settings ?? {}));
  }

  function resetSettings() {
    safeRemoveItem(KEYS.settings);
  }

  function getLastBackupDate() {
    try {
      return safeGetItem(KEYS.lastBackup) || null;
    } catch (error) {
      console.error("No se pudo leer la fecha del último respaldo:", error);
      return null;
    }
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
