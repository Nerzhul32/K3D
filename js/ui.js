/* ==========================================================================
   ui.js — Conecta la lógica de negocio (orders/dashboard/calculator/pdf)
   con el DOM. Es el único archivo que hace document.getElementById /
   querySelector para pintar cosas — el resto de módulos son lógica pura.

   Namespace global: window.K3D.ui
   ========================================================================== */

K3D.ui = (function () {
  const { utils, orders, dashboard, calculator, pdf } = K3D;

  const els = {
    sidebarToggle: document.getElementById("sidebarToggle"),
    logoImg: document.getElementById("logoImg"),
    sidebarLogoFallback: document.getElementById("sidebarLogoFallback"),
    sidebarBrandName: document.getElementById("sidebarBrandName"),
    sidebarBrandTag: document.getElementById("sidebarBrandTag"),
    toast: document.getElementById("toast"),

    navItems: document.querySelectorAll(".nav-item[data-view]"),
    views: document.querySelectorAll(".view[data-view]"),

    // Dashboard
    globalSearchInput: document.getElementById("globalSearchInput"),
    searchResults: document.getElementById("searchResults"),
    searchResultsCount: document.getElementById("searchResultsCount"),
    searchResultsGrid: document.getElementById("searchResultsGrid"),
    searchEmptyState: document.getElementById("searchEmptyState"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    dashboardContent: document.getElementById("dashboardContent"),
    metricsGrid: document.getElementById("metricsGrid"),
    dashboardColumns: document.getElementById("dashboardColumns"),
    dashboardEmpty: document.getElementById("dashboardEmpty"),
    latestJobsGrid: document.getElementById("latestJobsGrid"),
    activityList: document.getElementById("activityList"),
    dashboardNewQuoteBtn: document.getElementById("dashboardNewQuoteBtn"),
    dashboardJobsBtn: document.getElementById("dashboardJobsBtn"),
    dashboardSettingsBtn: document.getElementById("dashboardSettingsBtn"),

    // Dashboard — pestañas (Resumen / Conversor opcional)
    dashboardTabButtons: document.querySelectorAll(".dashboard-tab[data-dashboard-tab]"),
    dashboardTabPanels: document.querySelectorAll(".dashboard-tab-panel[data-dashboard-panel]"),
    quoteGoToConverterLink: document.getElementById("quoteGoToConverterLink"),

    // Nueva Cotización
    quoteClientNameInput: document.getElementById("quoteClientNameInput"),
    quoteClientContactInput: document.getElementById("quoteClientContactInput"),
    quoteMaterialInput: document.getElementById("quoteMaterialInput"),
    quoteColorInput: document.getElementById("quoteColorInput"),
    quoteQuantityInput: document.getElementById("quoteQuantityInput"),
    quoteEstimatedTimeInput: document.getElementById("quoteEstimatedTimeInput"),
    quoteDescriptionInput: document.getElementById("quoteDescriptionInput"),
    quoteNotesInput: document.getElementById("quoteNotesInput"),

    quoteForm: document.getElementById("quoteEstimateForm"),
    quoteUsdInput: document.getElementById("quoteUsdInput"),
    quoteMultiplierInput: document.getElementById("quoteMultiplierInput"),
    quoteMultiplierChips: document.querySelectorAll("#quoteMultiplierChips .chip"),
    quoteDolarInput: document.getElementById("quoteDolarInput"),
    quoteDolarHint: document.getElementById("quoteDolarHint"),
    quoteDolarSourceBadge: document.getElementById("quoteDolarSourceBadge"),
    quoteRefreshFx: document.getElementById("quoteRefreshFx"),
    quoteFxStatus: document.getElementById("quoteFxStatus"),
    quoteFxStatusText: document.getElementById("quoteFxStatusText"),
    quoteErrorBanner: document.getElementById("quoteErrorBanner"),
    quoteEstimateBtn: document.getElementById("quoteEstimateBtn"),
    quoteEstimateContainer: document.getElementById("estimate"),
    quoteEstimateValue: document.getElementById("quoteEstimateValue"),
    quoteEstimateBreakdown: document.getElementById("quoteEstimateBreakdown"),
    quoteUseAsFinalBtn: document.getElementById("quoteUseAsFinalBtn"),

    quoteFinalPriceInput: document.getElementById("quoteFinalPriceInput"),
    quoteRoundBtn: document.getElementById("quoteRoundBtn"),
    quoteBreakdownTotal: document.getElementById("quoteBreakdownTotal"),
    quoteBreakdownAbono: document.getElementById("quoteBreakdownAbono"),
    quoteBreakdownSaldo: document.getElementById("quoteBreakdownSaldo"),
    quoteCopyBtn: document.getElementById("quoteCopyBtn"),
    quoteExportPdfBtn: document.getElementById("quoteExportPdfBtn"),
    quoteSaveBtn: document.getElementById("quoteSaveBtn"),

    // Modal de confirmación reutilizable
    confirmModalOverlay: document.getElementById("confirmModalOverlay"),
    confirmModalTitle: document.getElementById("confirmModalTitle"),
    confirmModalMessage: document.getElementById("confirmModalMessage"),
    confirmModalCancelBtn: document.getElementById("confirmModalCancelBtn"),
    confirmModalConfirmBtn: document.getElementById("confirmModalConfirmBtn"),

    // Trabajos
    jobsGrid: document.getElementById("jobsGrid"),
    jobsEmptyState: document.getElementById("jobsEmptyState"),

    // Historial
    historySearchInput: document.getElementById("historySearchInput"),
    historyDateInput: document.getElementById("historyDateInput"),
    historyClearBtn: document.getElementById("historyClearBtn"),
    historyGrid: document.getElementById("historyGrid"),
    historyEmptyState: document.getElementById("historyEmptyState"),

    // Configuración
    settingsForm: document.getElementById("settingsForm"),
    settingsCompanyName: document.getElementById("settingsCompanyName"),
    settingsCompanyTagline: document.getElementById("settingsCompanyTagline"),
    settingsCompanyEmail: document.getElementById("settingsCompanyEmail"),
    settingsCompanyPhone: document.getElementById("settingsCompanyPhone"),
    settingsCompanyInstagram: document.getElementById("settingsCompanyInstagram"),
    settingsCompanyAddress: document.getElementById("settingsCompanyAddress"),
    settingsLogoInput: document.getElementById("settingsLogoInput"),
    settingsLogoPreview: document.getElementById("settingsLogoPreview"),
    settingsChooseLogoBtn: document.getElementById("settingsChooseLogoBtn"),
    settingsRemoveLogoBtn: document.getElementById("settingsRemoveLogoBtn"),
    settingsPdfAccentColor: document.getElementById("settingsPdfAccentColor"),
    settingsPdfTextColor: document.getElementById("settingsPdfTextColor"),
    settingsPdfSoftColor: document.getElementById("settingsPdfSoftColor"),
    settingsPdfAccentCode: document.getElementById("settingsPdfAccentCode"),
    settingsPdfTextCode: document.getElementById("settingsPdfTextCode"),
    settingsPdfSoftCode: document.getElementById("settingsPdfSoftCode"),
    settingsMultiplier: document.getElementById("settingsMultiplier"),
    settingsDeposit: document.getElementById("settingsDeposit"),
    settingsValidity: document.getElementById("settingsValidity"),
    settingsInitialStatus: document.getElementById("settingsInitialStatus"),
    settingsAutoRound: document.getElementById("settingsAutoRound"),
    settingsPdfTitle: document.getElementById("settingsPdfTitle"),
    settingsPdfMessage: document.getElementById("settingsPdfMessage"),
    settingsVisibilityInputs: document.querySelectorAll("[data-visibility]"),
    settingsOrdersCount: document.getElementById("settingsOrdersCount"),
    settingsLastBackup: document.getElementById("settingsLastBackup"),
    settingsExportBackupBtn: document.getElementById("settingsExportBackupBtn"),
    settingsImportBackupBtn: document.getElementById("settingsImportBackupBtn"),
    settingsImportBackupInput: document.getElementById("settingsImportBackupInput"),
    settingsDeleteDataBtn: document.getElementById("settingsDeleteDataBtn"),
    settingsResetBtn: document.getElementById("settingsResetBtn"),
  };
  function initSidebarToggle() {
    const mobileQuery = window.matchMedia("(max-width: 860px)");

    const closeMobileNav = () => {
      document.body.classList.remove("mobile-nav-open");
      els.sidebarToggle?.setAttribute("aria-expanded", "false");
      els.sidebarToggle?.setAttribute("aria-label", "Abrir panel de atajos");
    };

    const syncSidebarMode = () => {
      if (mobileQuery.matches) {
        document.body.classList.remove("sidebar-collapsed");
        closeMobileNav();
      } else {
        closeMobileNav();
      }
    };

    els.sidebarToggle?.setAttribute("aria-controls", "sidebarNav");
    els.sidebarToggle?.setAttribute("aria-expanded", "false");

    els.sidebarToggle?.addEventListener("click", () => {
      if (mobileQuery.matches) {
        const isOpen = document.body.classList.toggle("mobile-nav-open");
        els.sidebarToggle.setAttribute("aria-expanded", String(isOpen));
        els.sidebarToggle.setAttribute(
          "aria-label",
          isOpen ? "Cerrar panel de atajos" : "Abrir panel de atajos"
        );
        return;
      }

      document.body.classList.toggle("sidebar-collapsed");
    });

    document.addEventListener("click", (event) => {
      if (!mobileQuery.matches || !document.body.classList.contains("mobile-nav-open")) return;
      if (event.target.closest(".sidebar")) return;
      closeMobileNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMobileNav();
    });

    mobileQuery.addEventListener?.("change", syncSidebarMode);
    syncSidebarMode();
  }

  // Estado del formulario "Nueva Cotización" — es independiente del precio
  // final hasta que el usuario decide usarlo (ver quoteState.estimatedCLP).
  const quoteState = {
    estimatedCLP: null,
    estimateSnapshot: null, // "usd|multiplier|dolar" al momento del último cálculo — detecta cuándo el estimado quedó desactualizado
    finalPriceCLP: null,
    dolarSource: "api", // "api" | "stored" | "manual"
  };

  /* ---------------------------------------------------------------- */
  /* Toast                                                              */
  /* ---------------------------------------------------------------- */

  let toastTimeout = null;
  function showToast(message) {
    if (!els.toast) {
      console.warn("Toast no disponible, mensaje:", message);
      return;
    }
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  function getPdfExportSuccessMessage(previewOpened, label) {
    return previewOpened
      ? `${label} se descargó y se abrió en una pestaña nueva`
      : `${label} se descargó. Permite ventanas emergentes para abrirla automáticamente`;
  }

  /* ---------------------------------------------------------------- */
  /* Validación de campos                                                */
  /* --------------------------------------------------------------------
     Marca visualmente un input/textarea como inválido (borde rojo) sin
     bloquear la escritura. Se usa antes de guardar una cotización, y en
     el estimador para USD/multiplicador/dólar.
     ---------------------------------------------------------------- */

  function setFieldInvalid(inputEl, isInvalid) {
    const shell = inputEl.closest(".input-shell") || inputEl.closest(".textarea-shell");
    if (!shell) return;
    shell.classList.toggle("input-shell--invalid", isInvalid && shell.classList.contains("input-shell"));
    shell.classList.toggle("textarea-shell--invalid", isInvalid && shell.classList.contains("textarea-shell"));
  }

  function clearQuoteFieldErrors() {
    [
      els.quoteClientNameInput,
      els.quoteDescriptionInput,
      els.quoteQuantityInput,
      els.quoteFinalPriceInput,
      els.quoteUsdInput,
      els.quoteMultiplierInput,
      els.quoteDolarInput,
    ].forEach((el) => setFieldInvalid(el, false));
  }

  /**
   * Valida el formulario completo antes de guardar. Devuelve { valid, firstErrorMessage }.
   * Marca todos los campos inválidos a la vez (no solo el primero), para que
   * el usuario vea de un vistazo todo lo que falta corregir.
   */
  function validateQuoteForm() {
    const errors = [];

    const clientNameOk = els.quoteClientNameInput.value.trim() !== "";
    setFieldInvalid(els.quoteClientNameInput, !clientNameOk);
    if (!clientNameOk) errors.push("El nombre del cliente es obligatorio");

    const descriptionOk = els.quoteDescriptionInput.value.trim() !== "";
    setFieldInvalid(els.quoteDescriptionInput, !descriptionOk);
    if (!descriptionOk) errors.push("La descripción del trabajo es obligatoria");

    const quantityOk = utils.isPositiveInteger(els.quoteQuantityInput.value);
    setFieldInvalid(els.quoteQuantityInput, !quantityOk);
    if (!quantityOk) errors.push("La cantidad debe ser un número entero mayor o igual a 1");

    const finalPriceOk = utils.isPositiveNumber(quoteState.finalPriceCLP);
    setFieldInvalid(els.quoteFinalPriceInput, !finalPriceOk);
    if (!finalPriceOk) errors.push("El precio final debe ser mayor a 0");

    return { valid: errors.length === 0, firstErrorMessage: errors[0] };
  }

  /* ---------------------------------------------------------------- */
  /* Modal de confirmación reutilizable                                  */
  /* --------------------------------------------------------------------
     Reemplaza a confirm() del navegador. Uso:
       showConfirmModal({
         title: "Cancelar trabajo",
         message: "¿Seguro que quieres cancelar PG-0012? Esta acción no se puede deshacer.",
         confirmLabel: "Cancelar trabajo",
         onConfirm: () => { ... },
         onCancel: () => { ... }, // opcional
       });
     ---------------------------------------------------------------- */

  let confirmModalHandlers = null;

  function showConfirmModal({ title, message, confirmLabel = "Confirmar", onConfirm, onCancel }) {
    els.confirmModalTitle.textContent = title;
    els.confirmModalMessage.textContent = message;
    els.confirmModalConfirmBtn.textContent = confirmLabel;
    els.confirmModalOverlay.hidden = false;
    confirmModalHandlers = { onConfirm, onCancel };
    els.confirmModalConfirmBtn.focus();
  }

  function hideConfirmModal({ confirmed }) {
    els.confirmModalOverlay.hidden = true;
    const handlers = confirmModalHandlers;
    confirmModalHandlers = null;
    if (!handlers) return;
    if (confirmed) handlers.onConfirm?.();
    else handlers.onCancel?.();
  }

  function initConfirmModal() {
    els.confirmModalConfirmBtn.addEventListener("click", () => hideConfirmModal({ confirmed: true }));
    els.confirmModalCancelBtn.addEventListener("click", () => hideConfirmModal({ confirmed: false }));
    els.confirmModalOverlay.addEventListener("click", (event) => {
      if (event.target === els.confirmModalOverlay) hideConfirmModal({ confirmed: false });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.confirmModalOverlay.hidden) hideConfirmModal({ confirmed: false });
    });
  }

  /* ---------------------------------------------------------------- */
  /* Navegación entre vistas (sidebar)                                   */
  /* ---------------------------------------------------------------- */

  function switchView(viewName) {
    els.navItems.forEach((item) => item.classList.toggle("is-active", item.dataset.view === viewName));
    els.views.forEach((view) => view.classList.toggle("is-active", view.dataset.view === viewName));

    // Refrescar datos al entrar a cada vista, por si cambiaron en otra.
    if (viewName === "dashboard") { renderDashboard(); refreshActiveSearchIfNeeded(); }
    if (viewName === "jobs") renderJobsView();
    if (viewName === "history") renderHistoryView();
    if (viewName === "settings") renderSettingsView();
  }

  /* ---------------------------------------------------------------- */
  /* Dashboard — pestañas (Resumen / Conversor opcional)                  */
  /* ---------------------------------------------------------------- */

  let converterFxLoaded = false; // el tipo de cambio solo se consulta al abrir la pestaña, no al iniciar la app

  function switchDashboardTab(tabName) {
    els.dashboardTabButtons.forEach((btn) => {
      const isActive = btn.dataset.dashboardTab === tabName;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    els.dashboardTabPanels.forEach((panel) => {
      panel.hidden = panel.dataset.dashboardPanel !== tabName;
    });

    if (tabName === "converter" && !converterFxLoaded) {
      converterFxLoaded = true;
      fetchDolarIntoQuoteForm();
    }
  }

  function initDashboardTabs() {
    els.dashboardTabButtons.forEach((btn) => {
      btn.addEventListener("click", () => switchDashboardTab(btn.dataset.dashboardTab));
    });

    els.quoteGoToConverterLink?.addEventListener("click", (event) => {
      event.preventDefault();
      switchView("dashboard");
      switchDashboardTab("converter");
    });
  }

  function initNavigation() {
    els.navItems.forEach((item) => {
      item.addEventListener("click", () => {
        if (item.disabled) return;
        switchView(item.dataset.view);
        if (window.matchMedia("(max-width: 860px)").matches) {
          document.body.classList.remove("mobile-nav-open");
          els.sidebarToggle?.setAttribute("aria-expanded", "false");
          els.sidebarToggle?.setAttribute("aria-label", "Abrir panel de atajos");
        }
      });
    });
  }

  /* ---------------------------------------------------------------- */
  /* Tarjeta de trabajo reutilizable (dashboard, búsqueda, trabajos,    */
  /* historial)                                                          */
  /* ---------------------------------------------------------------- */

  /**
   * Crea el elemento DOM de una tarjeta de trabajo.
   * `interactive: true` agrega el selector de estado y el botón de eliminar
   * (usado en "Trabajos" e "Historial").
   */
  function createJobCard(order, { interactive = false, dashboardCard = false } = {}) {
    const statusInfo = orders.getStatusInfo(order.status);
    const card = document.createElement("article");
    card.className = `job-card ${dashboardCard ? "job-card--dashboard" : ""}`.trim();

    const badge = interactive
      ? `
        <select class="status-select" data-order-id="${order.id}"
          style="--status-color: ${statusInfo.color}">
          ${orders.STATUSES.map(
        (s) => `<option value="${s.key}" ${s.key === order.status ? "selected" : ""}>${s.label}</option>`
      ).join("")}
        </select>`
      : `<span class="status-badge" style="--status-color: ${statusInfo.color}">${statusInfo.label}</span>`;

    const downloadPdfButton = interactive
      ? `<button type="button" class="job-card__pdf" title="Descargar PDF" aria-label="Descargar PDF">⇩</button>`
      : "";

    const deleteButton = interactive
      ? `<button type="button" class="job-card__delete" title="Eliminar trabajo" aria-label="Eliminar trabajo">✕</button>`
      : "";

    if (dashboardCard) {
      card.innerHTML = `
        <div class="job-card__top">
          <span class="job-card__id">${order.id}</span>
        </div>
        <h3 class="job-card__client">${utils.escapeHtml(order.client?.name || "Sin nombre")}</h3>
        <p class="job-card__description">${utils.escapeHtml(utils.truncate(order.job?.description || "Sin descripción", 88))}</p>
        <div class="job-card__meta-grid">
          <div class="job-card__meta-item">
            <span class="job-card__meta-label">Estado</span>
            ${badge}
          </div>
          <div class="job-card__meta-item">
            <span class="job-card__meta-label">Fecha</span>
            <span class="job-card__date">${utils.formatDate(order.createdAt)}</span>
          </div>
        </div>
        <div class="job-card__bottom job-card__bottom--dashboard">
          <div class="job-card__price-block">
            <span class="job-card__meta-label">Precio</span>
            <span class="job-card__price">${utils.formatCLP(order.pricing?.finalPrice || 0)}</span>
          </div>
          <button type="button" class="btn btn--ghost job-card__view">Ver trabajo</button>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div class="job-card__top">
          <span class="job-card__id">${order.id}</span>
          <div class="job-card__top-actions">
            ${badge}
            ${downloadPdfButton}
            ${deleteButton}
          </div>
        </div>
        <h3 class="job-card__client">${utils.escapeHtml(order.client?.name || "Sin nombre")}</h3>
        <p class="job-card__description">${utils.escapeHtml(utils.truncate(order.job?.description || "Sin descripción", 70))}</p>
        <div class="job-card__bottom">
          <span class="job-card__price">${utils.formatCLP(order.pricing?.finalPrice || 0)}</span>
          <span class="job-card__date">${utils.formatDate(order.createdAt)}</span>
        </div>
      `;
    }

    if (dashboardCard) {
      card.querySelector(".job-card__view")?.addEventListener("click", () => switchView("jobs"));
    }

    if (interactive) {
      card.querySelector(".job-card__pdf")?.addEventListener("click", () => {
        try {
          const result = pdf.exportQuotationPdf(order, els.logoImg);
          showToast(getPdfExportSuccessMessage(result.previewOpened, `PDF de ${order.id}`));
        } catch (error) {
          console.error("Error generando PDF del trabajo:", error);
          showToast(getUserFacingErrorMessage(error, "No se pudo generar el PDF"));
        }
      });

      const select = card.querySelector(".status-select");
      const previousValue = order.status;

      select.addEventListener("change", (event) => {
        const newStatus = event.target.value;

        const applyStatusChange = () => {
          try {
            orders.updateStatus(order.id, newStatus);
            showToast(`Estado actualizado a ${orders.getStatusInfo(newStatus).label}`);
            refreshListViews();
          } catch (error) {
            console.error("Error actualizando el estado:", error);
            showToast("No se pudo actualizar el estado");
            select.value = previousValue;
          }
        };

        // Cambiar a "cancelado" es una acción destructiva — se confirma antes.
        if (newStatus === "cancelado") {
          showConfirmModal({
            title: "Cancelar trabajo",
            message: `¿Confirmas cancelar el trabajo ${order.id} (${order.client?.name || "sin nombre"})? Esta acción no se puede deshacer.`,
            confirmLabel: "Cancelar trabajo",
            onConfirm: applyStatusChange,
            onCancel: () => {
              select.value = previousValue; // revertir el <select> visualmente
            },
          });
          return;
        }

        applyStatusChange();
      });

      card.querySelector(".job-card__delete").addEventListener("click", () => {
        showConfirmModal({
          title: "Eliminar trabajo",
          message: `¿Confirmas eliminar el trabajo ${order.id} (${order.client?.name || "sin nombre"})? Esta acción no se puede deshacer.`,
          confirmLabel: "Eliminar trabajo",
          onConfirm: () => {
            try {
              orders.remove(order.id);
              showToast(`Trabajo ${order.id} eliminado`);
              refreshListViews();
            } catch (error) {
              console.error("Error eliminando el trabajo:", error);
              showToast("No se pudo eliminar el trabajo");
            }
          },
        });
      });
    }

    return card;
  }

  /** Vuelve a pintar todas las vistas que muestran listas de trabajos, tras
   *  un cambio de estado o una eliminación (sin importar desde cuál se disparó). */
  function refreshListViews() {
    renderJobsView();
    renderHistoryView();
    renderDashboard();
    refreshActiveSearchIfNeeded();
  }

  /** Si el buscador global tiene una búsqueda activa, la vuelve a correr —
   *  evita que la tarjeta de un trabajo eliminado o con estado viejo quede
   *  pegada en los resultados hasta que el usuario vuelva a escribir. */
  function refreshActiveSearchIfNeeded() {
    if (els.globalSearchInput.value.trim() !== "") {
      renderSearchResults(els.globalSearchInput.value);
    }
  }

  /* ---------------------------------------------------------------- */
  /* Dashboard                                                           */
  /* ---------------------------------------------------------------- */

  function renderMetrics() {
    const m = dashboard.computeMetrics();
    const cards = [
      { label: "Pendientes", value: m.pendingQuotes, icon: "PE" },
      { label: "En curso", value: m.printing, icon: "EC" },
      { label: "Listos para entrega", value: m.readyForDelivery, icon: "LE" },
      { label: "Cerrados este mes", value: m.deliveredThisMonth, icon: "CM" },
      { label: "Ingresos del mes", value: utils.formatCLP(m.incomeThisMonth), icon: "CLP", isCurrency: true },
    ];

    els.metricsGrid.innerHTML = cards
      .map(
        (c) => `
        <div class="metric-card ${c.isCurrency ? "metric-card--accent" : ""}">
          <span class="metric-card__icon">${c.icon}</span>
          <span class="metric-card__value">${c.value}</span>
          <span class="metric-card__label">${c.label}</span>
        </div>`
      )
      .join("");
  }

  function renderLatestJobs() {
    const latest = dashboard.getLatestOrders(4);
    els.latestJobsGrid.innerHTML = "";

    if (latest.length === 0) {
      return;
    }

    latest.forEach((order) => els.latestJobsGrid.appendChild(createJobCard(order, { dashboardCard: true })));
  }

  function renderActivity() {
    const activity = dashboard.getRecentActivity(6);
    els.activityList.innerHTML = "";

    if (activity.length === 0) {
      els.activityList.innerHTML = `<li class="activity-item activity-item--empty">Aún no hay actividad para mostrar.</li>`;
      return;
    }

    activity.forEach((item) => {
      const li = document.createElement("li");
      li.className = "activity-item";
      li.innerHTML = `
        <span class="activity-item__dot" style="background:${item.statusColor}"></span>
        <span class="activity-item__text"><strong>${item.id}</strong> · ${utils.escapeHtml(item.clientName)} — ${item.statusLabel}</span>
        <span class="activity-item__time">${utils.formatDateTime(item.timestamp)}</span>
      `;
      els.activityList.appendChild(li);
    });
  }

  function renderDashboard() {
    renderMetrics();
    const hasOrders = dashboard.getLatestOrders(1).length > 0;

    els.dashboardColumns.hidden = !hasOrders;
    els.dashboardEmpty.hidden = hasOrders;

    if (!hasOrders) {
      els.latestJobsGrid.innerHTML = "";
      els.activityList.innerHTML = "";
      return;
    }

    renderLatestJobs();
    renderActivity();
  }

  function initDashboardShortcuts() {
    [
      [els.dashboardNewQuoteBtn, "new-quote"],
      [els.dashboardJobsBtn, "jobs"],
      [els.dashboardSettingsBtn, "settings"],
    ].forEach(([button, viewName]) => {
      button?.addEventListener("click", () => switchView(viewName));
    });
  }

  /* ---------------------------------------------------------------- */
  /* Buscador global                                                     */
  /* ---------------------------------------------------------------- */

  function renderSearchResults(query) {
    const trimmed = query.trim();

    if (trimmed === "") {
      els.searchResults.hidden = true;
      els.dashboardContent.hidden = false;
      return;
    }

    els.dashboardContent.hidden = true;
    els.searchResults.hidden = false;

    const results = orders.search(trimmed);
    els.searchResultsGrid.innerHTML = "";

    if (results.length === 0) {
      els.searchResultsGrid.hidden = true;
      els.searchEmptyState.hidden = false;
      els.searchResultsCount.textContent = `Sin resultados para "${trimmed}"`;
      return;
    }

    els.searchResultsGrid.hidden = false;
    els.searchEmptyState.hidden = true;
    els.searchResultsCount.textContent = `${results.length} resultado${results.length === 1 ? "" : "s"} para "${trimmed}"`;

    results.forEach((order) => els.searchResultsGrid.appendChild(createJobCard(order)));
  }

  function initGlobalSearch() {
    const handleInput = utils.debounce((event) => renderSearchResults(event.target.value), 150);
    els.globalSearchInput.addEventListener("input", handleInput);

    els.clearSearchBtn.addEventListener("click", () => {
      els.globalSearchInput.value = "";
      renderSearchResults("");
      els.globalSearchInput.focus();
    });
  }

  /* ---------------------------------------------------------------- */
  /* Nueva Cotización — conversor de referencia (columna centro)          */
  /* ---------------------------------------------------------------- */

  async function fetchDolarIntoQuoteForm() {
    setFxStatus("loading", "Consultando tipo de cambio…");
    els.quoteErrorBanner.hidden = true;

    try {
      const valorDolar = await calculator.fetchDolarObservado();

      // Éxito: se usa el valor fresco y se guarda como respaldo para la
      // próxima vez que la API falle.
      try {
        K3D.storage.setLastValidDolar(valorDolar);
      } catch (error) {
        console.warn("No se pudo guardar el tipo de cambio como respaldo:", error);
        showToast(getUserFacingErrorMessage(error, "No se pudo guardar el tipo de cambio como respaldo"));
      }
      els.quoteDolarInput.value = Math.round(valorDolar);
      utils.formatCLPInput(els.quoteDolarInput);
      els.quoteDolarHint.textContent = "Obtenido automáticamente desde mindicador.cl";
      setFxStatus("ok", `Tipo de cambio actual: ${utils.formatCLP(valorDolar)}`);
      setDolarSource("api");
      markEstimateStaleIfNeeded(); // el tipo de cambio cambió: si ya había un estimado, queda desactualizado
    } catch (error) {
      console.error("Error obteniendo el tipo de cambio:", error);

      // Falla la API: nunca se borra el último valor válido. Si existe uno
      // guardado, se usa como respaldo (dejando claro que es un valor
      // almacenado, no uno fresco); si no existe ninguno, recién ahí se pide
      // ingreso manual.
      const stored = K3D.storage.getLastValidDolar();

      if (stored) {
        els.quoteDolarInput.value = Math.round(stored.value);
        utils.formatCLPInput(els.quoteDolarInput);
        els.quoteDolarHint.textContent = `Sin conexión — usando el último valor guardado (${utils.formatDateTime(stored.timestamp)})`;
        setFxStatus("error", "No se pudo actualizar el tipo de cambio. Usando el último valor guardado.");
        setDolarSource("stored");
        markEstimateStaleIfNeeded();
      } else {
        els.quoteDolarInput.value = "";
        els.quoteDolarInput.placeholder = "Ingresa el valor manualmente";
        els.quoteDolarHint.textContent = "No se pudo obtener el valor automático. Ingrésalo tú mismo.";
        setFxStatus("error", "No se pudo obtener el tipo de cambio automáticamente");
        setDolarSource("manual");
      }

      els.quoteErrorBanner.hidden = false;
    }
  }

  /** Actualiza el badge "automático / almacenado / manual" junto al campo del dólar. */
  function setDolarSource(source) {
    quoteState.dolarSource = source;
    const labels = { api: "automático", stored: "almacenado", manual: "manual" };
    els.quoteDolarSourceBadge.textContent = labels[source] || "manual";
    els.quoteDolarSourceBadge.dataset.source = source;
  }

  function setFxStatus(stateName, text) {
    els.quoteFxStatus.dataset.state = stateName;
    els.quoteFxStatusText.textContent = text;
  }

  function handleEstimate(event) {
    event.preventDefault();

    const usd = parseFloat(els.quoteUsdInput.value);
    const multiplier = parseFloat(els.quoteMultiplierInput.value);
    const dolar = utils.parseCLP(els.quoteDolarInput.value);

    const usdOk = utils.isPositiveNumber(usd);
    const multiplierOk = utils.isPositiveNumber(multiplier);
    const dolarOk = utils.isPositiveNumber(dolar);

    setFieldInvalid(els.quoteUsdInput, !usdOk);
    setFieldInvalid(els.quoteMultiplierInput, !multiplierOk);
    setFieldInvalid(els.quoteDolarInput, !dolarOk);

    if (!usdOk) { showToast("Ingresa un costo base válido en USD (mayor a 0)"); els.quoteUsdInput.focus(); return; }
    if (!multiplierOk) { showToast("Ingresa un multiplicador válido (mayor a 0)"); els.quoteMultiplierInput.focus(); return; }
    if (!dolarOk) { showToast("Ingresa un tipo de cambio válido (mayor a 0)"); els.quoteDolarInput.focus(); return; }

    const estimated = calculator.estimate(usd, multiplier, dolar);
    quoteState.estimatedCLP = estimated;
    quoteState.estimateSnapshot = getEstimateInputsSnapshot();

    els.quoteEstimateValue.textContent = utils.formatCLP(estimated);
    els.quoteEstimateBreakdown.innerHTML =
      `US$${usd.toFixed(2)} <span class="op">×</span> ${multiplier} <span class="op">×</span> ${utils.formatCLP(dolar)}`;

    els.quoteEstimateContainer.classList.remove("estimate--stale");
    els.quoteUseAsFinalBtn.disabled = false;
  }

  /** Snapshot de los 3 inputs que determinan el estimado — se usa para detectar cambios posteriores. */
  function getEstimateInputsSnapshot() {
    return `${els.quoteUsdInput.value}|${els.quoteMultiplierInput.value}|${els.quoteDolarInput.value}`;
  }

  /**
   * Si ya existe un estimado calculado y el usuario sigue editando USD,
   * multiplicador o dólar, el estimado queda visualmente "desactualizado"
   * y no se puede usar como precio final hasta volver a presionar
   * "Calcular estimado". Esto evita usar por error un valor que ya no
   * corresponde a los inputs actuales.
   */
  function markEstimateStaleIfNeeded() {
    if (quoteState.estimatedCLP == null) return; // todavía no se ha calculado nada

    const isStale = getEstimateInputsSnapshot() !== quoteState.estimateSnapshot;
    els.quoteEstimateContainer.classList.toggle("estimate--stale", isStale);
    els.quoteUseAsFinalBtn.disabled = isStale;
  }

  /** Única vía en que el estimador puede tocar el precio final — requiere clic explícito. */
  function handleUseAsFinal() {
    if (quoteState.estimatedCLP == null) return;
    const config = K3D.settings.get().quotation;
    const finalValue = config.autoRoundPrice
      ? utils.roundToCommercialPrice(quoteState.estimatedCLP)
      : Math.round(quoteState.estimatedCLP);
    els.quoteFinalPriceInput.value = finalValue;
    utils.formatCLPInput(els.quoteFinalPriceInput);
    syncFinalPriceFromInput();
    switchView("new-quote"); // el conversor vive en Dashboard; se vuelve a Nueva Cotización para ver el resultado
    showToast("Precio final actualizado en Nueva Cotización");
  }

  function handleMultiplierChipClick(event) {
    els.quoteMultiplierInput.value = event.currentTarget.dataset.multiplier;
    markActiveChip(els.quoteMultiplierChips, els.quoteMultiplierInput.value);
    markEstimateStaleIfNeeded();
  }

  function markActiveChip(chipList, currentValue) {
    const current = parseFloat(currentValue);
    chipList.forEach((chip) => {
      chip.classList.toggle("is-active", parseFloat(chip.dataset.multiplier) === current);
    });
  }

  /* ---------------------------------------------------------------- */
  /* Nueva Cotización — precio final (columna derecha)                    */
  /* ---------------------------------------------------------------- */

  function syncFinalPriceFromInput() {
    const raw = els.quoteFinalPriceInput.value;
    const finalPrice = utils.parseCLP(raw);
    const isValid = utils.isPositiveNumber(finalPrice);
    quoteState.finalPriceCLP = isValid ? finalPrice : null;

    // Solo se marca como error visual si el usuario ya escribió algo inválido;
    // el campo vacío al inicio no debe verse "en error" todavía.
    setFieldInvalid(els.quoteFinalPriceInput, raw.trim() !== "" && !isValid);

    renderQuoteBreakdown(isValid ? quoteState.finalPriceCLP : null);

    els.quoteRoundBtn.disabled = !isValid;
    els.quoteCopyBtn.disabled = !isValid;
    els.quoteExportPdfBtn.disabled = !isValid;
    els.quoteSaveBtn.disabled = !isValid;
  }

  function renderQuoteBreakdown(total) {
    if (total == null) {
      els.quoteBreakdownTotal.textContent = "$0";
      els.quoteBreakdownAbono.textContent = "$0";
      els.quoteBreakdownSaldo.textContent = "$0";
      return;
    }
    const depositPercentage = Math.min(100, Math.max(0, Number(K3D.settings.get().quotation.depositPercentage) || 0));
    const abono = total * (depositPercentage / 100);
    els.quoteBreakdownTotal.textContent = utils.formatCLP(total);
    els.quoteBreakdownAbono.textContent = utils.formatCLP(abono);
    els.quoteBreakdownSaldo.textContent = utils.formatCLP(total - abono);
  }

  function handleRoundFinal() {
    if (quoteState.finalPriceCLP == null) return;
    const commercial = utils.roundToCommercialPrice(quoteState.finalPriceCLP);
    els.quoteFinalPriceInput.value = commercial;
    utils.formatCLPInput(els.quoteFinalPriceInput);
    syncFinalPriceFromInput();
    showToast(`Redondeado a ${utils.formatCLP(commercial)}`);
  }

  async function handleCopyFinal() {
    if (quoteState.finalPriceCLP == null) return;
    const text = utils.formatCLP(quoteState.finalPriceCLP);
    try {
      await navigator.clipboard.writeText(text);
      showToast("Precio copiado al portapapeles");
    } catch (error) {
      console.error("Error al copiar:", error);
      showToast("No se pudo copiar. Copia el valor manualmente.");
    }
  }

  /** Arma el objeto "order" en memoria a partir del formulario actual (no lo guarda). */
  function buildOrderFromQuoteForm(existingId) {
    return {
      id: existingId || null,
      status: K3D.settings.get().quotation.initialStatus,
      client: {
        name: els.quoteClientNameInput.value.trim() || "—",
        contact: els.quoteClientContactInput.value.trim() || "—",
      },
      job: {
        description: els.quoteDescriptionInput.value.trim() || "—",
        material: els.quoteMaterialInput.value.trim() || "—",
        color: els.quoteColorInput.value.trim() || "—",
        quantity: els.quoteQuantityInput.value.trim() || "1",
        estimatedTime: els.quoteEstimatedTimeInput.value.trim() || "—",
        notes: els.quoteNotesInput.value.trim() || "",
      },
      pricing: {
        finalPrice: quoteState.finalPriceCLP,
      },
    };
  }

  function handleExportQuotePdf() {
    if (quoteState.finalPriceCLP == null) {
      showToast("Ingresa un precio final antes de exportar");
      setFieldInvalid(els.quoteFinalPriceInput, true);
      return;
    }

    setButtonLoading(els.quoteExportPdfBtn, true, "Generando…");
    try {
      const result = pdf.exportQuotationPdf(buildOrderFromQuoteForm(), els.logoImg);
      showToast(getPdfExportSuccessMessage(result.previewOpened, "La cotización PDF"));
    } catch (error) {
      console.error(error);
      showToast(getUserFacingErrorMessage(error, "Error al generar el PDF"));
    } finally {
      setButtonLoading(els.quoteExportPdfBtn, false, "Exportar cotización PDF");
    }
  }

  function handleSaveQuote() {
    const { valid, firstErrorMessage } = validateQuoteForm();

    if (!valid) {
      showToast(firstErrorMessage);
      return;
    }

    setButtonLoading(els.quoteSaveBtn, true, "Guardando…");
    try {
      const orderData = buildOrderFromQuoteForm();
      delete orderData.id; // lo genera storage.js
      const saved = orders.create(orderData);

      showToast(`Cotización ${saved.id} creada correctamente`);
      resetQuoteForm(); // ya deja quoteSaveBtn deshabilitado (formulario vacío)
      renderDashboard();
    } catch (error) {
      console.error("Error guardando la cotización:", error);
      showToast(getUserFacingErrorMessage(error, "No se pudo guardar el trabajo"));
    } finally {
      // Siempre se restaura el texto del botón, tanto si se guardó bien
      // (resetQuoteForm ya lo dejó deshabilitado) como si falló (sigue
      // habilitado con los datos que el usuario ya había escrito).
      setButtonLoading(els.quoteSaveBtn, false, "Guardar cotización");
    }
  }

  /**
   * Alterna un pequeño estado de carga visual en un botón (clase + texto).
   * A propósito NO toca `disabled`: cada flujo (validación, reset del
   * formulario) es responsable de dejar el botón habilitado/deshabilitado
   * según corresponda — mezclar ambas cosas aquí generaba botones que
   * quedaban bloqueados después de guardar.
   */
  function setButtonLoading(buttonEl, isLoading, label) {
    buttonEl.classList.toggle("is-loading", isLoading);
    if (label) buttonEl.textContent = label;
  }

  function getUserFacingErrorMessage(error, fallbackMessage) {
    if (error?.code === "storage_quota_exceeded") {
      return "No se pudo completar la operación porque el almacenamiento local está lleno.";
    }

    if (error?.code === "storage_unavailable") {
      return "No se pudo acceder al almacenamiento local del navegador.";
    }

    if (error?.message === "jsPDF no está disponible") {
      return "No se pudo generar el PDF porque jsPDF no está disponible";
    }

    return error?.message || fallbackMessage;
  }

  function resetQuoteForm() {
    els.quoteClientNameInput.value = "";
    els.quoteClientContactInput.value = "";
    els.quoteMaterialInput.value = "";
    els.quoteColorInput.value = "";
    els.quoteQuantityInput.value = "1";
    els.quoteEstimatedTimeInput.value = "";
    els.quoteDescriptionInput.value = "";
    els.quoteNotesInput.value = "";

    els.quoteUsdInput.value = "";
    els.quoteEstimateValue.textContent = "$0";
    els.quoteEstimateBreakdown.textContent = "Ingresa los valores y presiona «Calcular referencia»";
    els.quoteEstimateContainer.classList.remove("estimate--stale");
    els.quoteUseAsFinalBtn.disabled = true;
    quoteState.estimatedCLP = null;
    quoteState.estimateSnapshot = null;

    // El multiplicador vuelve al valor por defecto — el dólar NO se toca,
    // para no obligar a re-consultar la API en cada cotización nueva.
    const defaultMultiplier = K3D.settings.get().quotation.defaultMultiplier;
    els.quoteMultiplierInput.value = defaultMultiplier;
    markActiveChip(els.quoteMultiplierChips, defaultMultiplier);

    els.quoteFinalPriceInput.value = "";
    quoteState.finalPriceCLP = null;
    renderQuoteBreakdown(null);
    els.quoteRoundBtn.disabled = true;
    els.quoteCopyBtn.disabled = true;
    els.quoteExportPdfBtn.disabled = true;
    els.quoteSaveBtn.disabled = true;

    clearQuoteFieldErrors();
    els.quoteClientNameInput.focus();
  }

  function initNewQuoteView() {
    const defaultMultiplier = K3D.settings.get().quotation.defaultMultiplier;
    els.quoteMultiplierInput.value = defaultMultiplier;
    markActiveChip(els.quoteMultiplierChips, defaultMultiplier);
    renderQuoteBreakdown(null);

    els.quoteForm.addEventListener("submit", handleEstimate);
    els.quoteRefreshFx.addEventListener("click", fetchDolarIntoQuoteForm);
    els.quoteUseAsFinalBtn.addEventListener("click", handleUseAsFinal);
    els.quoteMultiplierChips.forEach((chip) => chip.addEventListener("click", handleMultiplierChipClick));
    els.quoteMultiplierInput.addEventListener("input", () => {
      markActiveChip(els.quoteMultiplierChips, els.quoteMultiplierInput.value);
      markEstimateStaleIfNeeded();
    });

    // Cambiar USD o dólar a mano también invalida el estimado ya calculado.
    els.quoteUsdInput.addEventListener("input", markEstimateStaleIfNeeded);
    els.quoteDolarInput.addEventListener("input", () => {
      utils.formatCLPInput(els.quoteDolarInput);
      markEstimateStaleIfNeeded();
      // Si el usuario escribe el dólar a mano, deja de ser un valor
      // automático/almacenado — se marca "manual" de inmediato.
      setDolarSource("manual");
    });

    els.quoteFinalPriceInput.addEventListener("input", () => {
      utils.formatCLPInput(els.quoteFinalPriceInput);
      syncFinalPriceFromInput();
    });
    els.quoteRoundBtn.addEventListener("click", handleRoundFinal);
    els.quoteCopyBtn.addEventListener("click", handleCopyFinal);
    els.quoteExportPdfBtn.addEventListener("click", handleExportQuotePdf);
    els.quoteSaveBtn.addEventListener("click", handleSaveQuote);

    // El tipo de cambio ya no se consulta al iniciar: el conversor es
    // opcional (pestaña "Conversor" en Dashboard) y se carga recién al
    // abrirlo — ver switchDashboardTab().
  }

  /* ---------------------------------------------------------------- */
  /* Trabajos                                                             */
  /* ---------------------------------------------------------------- */

  function renderJobsView() {
    const all = orders.getAll();
    els.jobsGrid.innerHTML = "";

    if (all.length === 0) {
      els.jobsGrid.hidden = true;
      els.jobsEmptyState.hidden = false;
      return;
    }

    els.jobsGrid.hidden = false;
    els.jobsEmptyState.hidden = true;
    all.forEach((order) => els.jobsGrid.appendChild(createJobCard(order, { interactive: true })));
  }

  /* ---------------------------------------------------------------- */
  /* Historial                                                            */
  /* ---------------------------------------------------------------- */

  function renderHistoryView() {
    const query = els.historySearchInput.value;
    const date = els.historyDateInput.value;
    const results = orders.filterHistory(query, date);

    els.historyGrid.innerHTML = "";

    if (results.length === 0) {
      els.historyGrid.hidden = true;
      els.historyEmptyState.hidden = false;
      return;
    }

    els.historyGrid.hidden = false;
    els.historyEmptyState.hidden = true;
    results.forEach((order) => els.historyGrid.appendChild(createJobCard(order, { interactive: true })));
  }

  function initHistoryView() {
    const handleFilter = utils.debounce(renderHistoryView, 150);
    els.historySearchInput.addEventListener("input", handleFilter);
    els.historyDateInput.addEventListener("change", renderHistoryView);
    els.historyClearBtn.addEventListener("click", () => {
      els.historySearchInput.value = "";
      els.historyDateInput.value = "";
      renderHistoryView();
    });
  }


  /* ---------------------------------------------------------------- */
  /* Configuración                                                       */
  /* ---------------------------------------------------------------- */

  let settingsLogoDataUrl = "";

  function getCompanyInitials(name) {
    const words = String(name || "Tu Empresa").trim().split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map((word) => word.charAt(0).toUpperCase()).join("") || "TE";
  }

  function applyCompanyBranding(config = K3D.settings.get()) {
    const company = config.company || {};
    const name = company.name?.trim() || "Tu Empresa";
    const tagline = company.tagline?.trim() || "Panel de gestión";
    const logo = company.logoDataUrl || "";

    if (els.sidebarBrandName) {
      els.sidebarBrandName.innerHTML = `${utils.escapeHtml(name)}<span class="dot">.</span>`;
    }
    if (els.sidebarBrandTag) els.sidebarBrandTag.textContent = tagline;

    if (els.logoImg) {
      if (logo) {
        els.logoImg.src = logo;
        els.logoImg.alt = `Logo de ${name}`;
        els.logoImg.hidden = false;
        if (els.sidebarLogoFallback) els.sidebarLogoFallback.hidden = true;
      } else {
        els.logoImg.removeAttribute("src");
        els.logoImg.hidden = true;
        if (els.sidebarLogoFallback) {
          els.sidebarLogoFallback.textContent = getCompanyInitials(name);
          els.sidebarLogoFallback.hidden = false;
        }
      }
    }

    document.title = `${name} · Panel de gestión`;
  }

  function updateBreakdownLabels() {
    const pct = Number(K3D.settings.get().quotation.depositPercentage) || 0;
    const rows = document.querySelectorAll("#breakdown .breakdown__row");
    if (rows[1]?.firstElementChild) rows[1].firstElementChild.textContent = `Abono ${pct}%`;
    if (rows[2]?.firstElementChild) rows[2].firstElementChild.textContent = `Saldo ${100 - pct}%`;
    renderQuoteBreakdown(quoteState.finalPriceCLP);
  }

  function renderLogoPreview(dataUrl) {
    settingsLogoDataUrl = dataUrl || "";
    els.settingsLogoPreview.innerHTML = settingsLogoDataUrl
      ? `<img src="${settingsLogoDataUrl}" alt="Vista previa del logo">`
      : "<span>Sin logo</span>";
    els.settingsRemoveLogoBtn.hidden = !settingsLogoDataUrl;
  }

  function updateColorCode(input, code) {
    code.textContent = input.value.toLowerCase();
  }

  function renderBackupStats() {
    els.settingsOrdersCount.textContent = String(orders.getAll().length);
    const lastBackup = K3D.storage.getLastBackupDate();
    els.settingsLastBackup.textContent = lastBackup ? utils.formatDateTime(lastBackup) : "Nunca";
  }

  function renderSettingsView() {
    const config = K3D.settings.get();
    els.settingsCompanyName.value = config.company.name;
    els.settingsCompanyTagline.value = config.company.tagline || "Panel de gestión";
    els.settingsCompanyEmail.value = config.company.email;
    els.settingsCompanyPhone.value = config.company.phone;
    els.settingsCompanyInstagram.value = config.company.instagram;
    els.settingsCompanyAddress.value = config.company.address;
    renderLogoPreview(config.company.logoDataUrl);

    els.settingsPdfAccentColor.value = config.pdf.accentColor;
    els.settingsPdfTextColor.value = config.pdf.textColor;
    els.settingsPdfSoftColor.value = config.pdf.softBackgroundColor;
    updateColorCode(els.settingsPdfAccentColor, els.settingsPdfAccentCode);
    updateColorCode(els.settingsPdfTextColor, els.settingsPdfTextCode);
    updateColorCode(els.settingsPdfSoftColor, els.settingsPdfSoftCode);

    els.settingsMultiplier.value = config.quotation.defaultMultiplier;
    els.settingsDeposit.value = config.quotation.depositPercentage;
    els.settingsValidity.value = config.quotation.validityDays;
    els.settingsInitialStatus.value = config.quotation.initialStatus;
    els.settingsAutoRound.checked = config.quotation.autoRoundPrice;
    els.settingsPdfTitle.value = config.pdf.title;
    els.settingsPdfMessage.value = config.pdf.clientMessage;
    els.settingsVisibilityInputs.forEach((input) => {
      input.checked = Boolean(config.pdf.visibility[input.dataset.visibility]);
    });
    renderBackupStats();
  }

  function collectSettingsForm() {
    const visibility = {};
    els.settingsVisibilityInputs.forEach((input) => { visibility[input.dataset.visibility] = input.checked; });
    return {
      company: {
        name: els.settingsCompanyName.value.trim(),
        tagline: els.settingsCompanyTagline.value.trim() || "Panel de gestión",
        email: els.settingsCompanyEmail.value.trim(),
        phone: els.settingsCompanyPhone.value.trim(),
        instagram: els.settingsCompanyInstagram.value.trim(),
        address: els.settingsCompanyAddress.value.trim(),
        logoDataUrl: settingsLogoDataUrl,
      },
      pdf: {
        accentColor: els.settingsPdfAccentColor.value,
        textColor: els.settingsPdfTextColor.value,
        softBackgroundColor: els.settingsPdfSoftColor.value,
        title: els.settingsPdfTitle.value.trim() || "Cotización",
        clientMessage: els.settingsPdfMessage.value.trim(),
        visibility,
      },
      quotation: {
        defaultMultiplier: parseFloat(els.settingsMultiplier.value),
        depositPercentage: parseInt(els.settingsDeposit.value, 10),
        validityDays: parseInt(els.settingsValidity.value, 10),
        autoRoundPrice: els.settingsAutoRound.checked,
        initialStatus: els.settingsInitialStatus.value,
      },
    };
  }

  function handleSaveSettings(event) {
    event.preventDefault();
    const next = collectSettingsForm();
    if (!utils.isPositiveNumber(next.quotation.defaultMultiplier)) return showToast("El multiplicador debe ser mayor a 0");
    if (!Number.isInteger(next.quotation.depositPercentage) || next.quotation.depositPercentage < 0 || next.quotation.depositPercentage > 100) return showToast("El abono debe estar entre 0% y 100%");
    if (!Number.isInteger(next.quotation.validityDays) || next.quotation.validityDays < 1) return showToast("La validez debe ser de al menos 1 día");
    try {
      K3D.settings.save(next);
      els.quoteMultiplierInput.value = next.quotation.defaultMultiplier;
      markActiveChip(els.quoteMultiplierChips, next.quotation.defaultMultiplier);
      updateBreakdownLabels();
      applyCompanyBranding(next);
      showToast("Configuración guardada correctamente");
    } catch (error) {
      console.error("Error guardando la configuración:", error);
      showToast(getUserFacingErrorMessage(error, "No se pudo guardar la configuración"));
    }
  }

  function downloadJson(data, filename) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function initSettingsView() {
    els.settingsInitialStatus.innerHTML = orders.STATUSES.map((status) => `<option value="${status.key}">${status.label}</option>`).join("");
    els.settingsForm.addEventListener("submit", handleSaveSettings);
    els.settingsChooseLogoBtn.addEventListener("click", () => els.settingsLogoInput.click());
    els.settingsRemoveLogoBtn.addEventListener("click", () => renderLogoPreview(""));
    els.settingsLogoInput.addEventListener("change", () => {
      const file = els.settingsLogoInput.files?.[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) { showToast("El logo no debe superar 2 MB"); els.settingsLogoInput.value = ""; return; }
      const reader = new FileReader();
      reader.onload = () => renderLogoPreview(String(reader.result));
      reader.onerror = () => showToast("No se pudo leer el logo");
      reader.readAsDataURL(file);
    });
    [[els.settingsPdfAccentColor, els.settingsPdfAccentCode], [els.settingsPdfTextColor, els.settingsPdfTextCode], [els.settingsPdfSoftColor, els.settingsPdfSoftCode]].forEach(([input, code]) => input.addEventListener("input", () => updateColorCode(input, code)));

    els.settingsExportBackupBtn.addEventListener("click", () => {
      try {
        const backup = K3D.storage.createBackup();
        downloadJson(backup, `respaldo-panel-${new Date().toISOString().slice(0, 10)}.json`);
        renderBackupStats();
        showToast("Respaldo exportado correctamente");
      } catch (error) {
        console.error("Error exportando el respaldo:", error);
        showToast(getUserFacingErrorMessage(error, "No se pudo exportar el respaldo"));
      }
    });
    els.settingsImportBackupBtn.addEventListener("click", () => els.settingsImportBackupInput.click());
    els.settingsImportBackupInput.addEventListener("change", () => {
      const file = els.settingsImportBackupInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const backup = JSON.parse(String(reader.result));
          K3D.storage.restoreBackup(backup);
          renderSettingsView(); refreshListViews(); updateBreakdownLabels(); applyCompanyBranding();
          showToast("Respaldo importado correctamente");
        } catch (error) { console.error(error); showToast(getUserFacingErrorMessage(error, "No se pudo importar el respaldo")); }
        finally { els.settingsImportBackupInput.value = ""; }
      };
      reader.onerror = () => {
        els.settingsImportBackupInput.value = "";
        showToast("No se pudo leer el archivo de respaldo");
      };
      reader.readAsText(file);
    });
    els.settingsDeleteDataBtn.addEventListener("click", () => showConfirmModal({
      title: "Eliminar todos los datos",
      message: "Se eliminarán todos los trabajos guardados y el historial local. La configuración de empresa se conservará.",
      confirmLabel: "Eliminar datos",
      onConfirm: () => {
        try {
          K3D.storage.clearAllData();
          refreshListViews();
          renderBackupStats();
          showToast("Todos los trabajos fueron eliminados");
        } catch (error) {
          console.error("Error eliminando los datos:", error);
          showToast(getUserFacingErrorMessage(error, "No se pudieron eliminar los datos"));
        }
      },
    }));
    els.settingsResetBtn.addEventListener("click", () => showConfirmModal({
      title: "Restablecer configuración",
      message: "Se recuperarán los valores predeterminados. Los trabajos guardados no se eliminarán.",
      confirmLabel: "Restablecer",
      onConfirm: () => {
        try {
          K3D.settings.reset();
          renderSettingsView();
          updateBreakdownLabels();
          applyCompanyBranding();
          showToast("Configuración restablecida");
        } catch (error) {
          console.error("Error restableciendo la configuración:", error);
          showToast(getUserFacingErrorMessage(error, "No se pudo restablecer la configuración"));
        }
      },
    }));
    renderSettingsView();
  }

  /* ---------------------------------------------------------------- */
  /* Init general                                                         */
  /* ---------------------------------------------------------------- */

  function init() {
    // Si algún futuro cambio de HTML rompe un id esperado, esto evita que
    // la app quede en blanco sin explicación: al menos se ve el error en
    // consola y, si el toast ya está disponible, un aviso visible.
    try {
      initSidebarToggle();
      initNavigation();
      initDashboardShortcuts();
      initDashboardTabs();
      initGlobalSearch();
      initConfirmModal();
      initNewQuoteView();
      initHistoryView();
      initSettingsView();
      applyCompanyBranding();
      renderDashboard();
    } catch (error) {
      console.error("Error inicializando la aplicación:", error);
      showToast("Ocurrió un error al iniciar la app. Revisa la consola (F12).");
    }
  }

  return { init, showToast };
})();
