(function () {
  const MOBILE_375_ONLY_TITLE = 'Телевизор Blaupunkt 50" 50UJW5000T';
  const MOBILE_375_EXTRA_ROW_IDS = new Set(["100524675"]);
  const MOBILE_375_HIDDEN_ROW_IDS = new Set(["100524676"]);

  const LISTINGS = [
    {
      id: "100524674",
      title: 'Телевизор Blaupunkt 50" 50UJW5000T',
      sku: "1020",
      date: "04 сен 2021",
      condition: "новый",
      priceBYN: "9 400",
      priceUSD: "2 322",
      status: "active",
      adViews: "283",
      phoneViews: "7",
      image: 'img/Blaupunkt 50" 50UJW5000T.png',
    },
    {
      id: "100524675",
      title: 'Телевизор JVC 50" LT-50MU7500',
      sku: "1020",
      date: "04 сен 2021",
      condition: "новый",
      priceBYN: "9 400",
      priceUSD: "2 322",
      status: "active",
      adViews: "910 283",
      phoneViews: "5 987",
      image: "img/nophoto.png",
      image375: 'img/JVC 50" LT-50MU7500.png',
    },
    {
      id: "100524676",
      title: 'Телевизор Blaupunkt 50" 50UJW5000T',
      sku: "1020",
      date: "04 сен 2021",
      condition: "новый",
      priceBYN: "9 400",
      priceUSD: "2 322",
      status: "blocked",
      adViews: "910 283",
      phoneViews: "5 987",
      image: 'img/Blaupunkt 50" 50UJW5000T-2.png',
    },
    {
      id: "100524677",
      title: 'Телевизор JVC 50" LT-50MU7500',
      sku: "2N20433/442IWKs",
      date: "04 сен 2021",
      condition: "новый",
      priceBYN: "9 400",
      priceUSD: "2 322",
      status: "active",
      adViews: "910 283",
      phoneViews: "5 987",
      image: "img/nophoto.png",
    },
    {
      id: "100524678",
      title: 'Телевизор Blaupunkt 50" 50UJW5000T',
      sku: "1020",
      date: "04 сен 2021",
      condition: "новый",
      priceBYN: "9 400",
      priceUSD: "2 322",
      status: "paused",
      adViews: "910 283",
      phoneViews: "5 987",
      image: 'img/Blaupunkt 50" 50UJW5000T.png',
    },
    {
      id: "100524679",
      title: 'Телевизор JVC 50" LT-50MU7500',
      sku: "1020",
      date: "04 сен 2021",
      condition: "новый",
      priceBYN: "9 400",
      priceUSD: "2 322",
      status: "paused",
      adViews: "910 283",
      phoneViews: "5 987",
      image: 'img/JVC 50" LT-50MU7500.png',
    },
    {
      id: "100524680",
      title: 'Телевизор Blaupunkt 50" 50UJW5000T',
      sku: "1020",
      date: "04 сен 2021",
      condition: "новый",
      priceBYN: "9 400",
      priceUSD: "2 322",
      status: "paused",
      adViews: "910 283",
      phoneViews: "5 987",
      image: 'img/Blaupunkt 50" 50UJW5000T.png',
    },
  ];

  const tbody = document.querySelector("[data-listings-tbody]");
  const countEl = document.querySelector("[data-listings-count]");
  const pageActionsShell = document.querySelector("[data-page-actions-shell]");
  const pageSelectionCountEl = document.querySelector("[data-page-selection-count]");
  const rowMenu = document.getElementById("row-menu");
  const modalOverlay = document.getElementById("modal-add-overlay");
  const formAdd = document.getElementById("form-add-ad");

  const mqMobile375 = window.matchMedia("(max-width: 375px)");

  const STATUS_IMG_BY_INDEX = {
    active: new Set([0, 1, 3]),
    stop: new Set([2]),
    pause: new Set([4, 5, 6]),
  };

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function statusClass(status) {
    if (status === "active") return "listings-table__status-icon--active";
    if (status === "blocked") return "listings-table__status-icon--blocked";
    return "listings-table__status-icon--paused";
  }

  function statusImgTag(file, item) {
    const label = escapeHtml(item.status);
    const src = encodeURI(`img/${file}`);
    return `<img class="listings-table__status-img" src="${src}" width="12" height="12" alt="" title="${label}" />`;
  }

  function statusCellHtml(item, index) {
    if (STATUS_IMG_BY_INDEX.active.has(index)) return statusImgTag("active.png", item);
    if (STATUS_IMG_BY_INDEX.stop.has(index)) return statusImgTag("stop.png", item);
    if (STATUS_IMG_BY_INDEX.pause.has(index)) return statusImgTag("pause.png", item);
    const cls = statusClass(item.status);
    const t = escapeHtml(item.status);
    return `<span class="listings-table__status-icon ${cls}" title="${t}"></span>`;
  }

  function isRowVisibleOn375(item) {
    if (MOBILE_375_HIDDEN_ROW_IDS.has(item.id)) return false;
    return item.title === MOBILE_375_ONLY_TITLE || MOBILE_375_EXTRA_ROW_IDS.has(item.id);
  }

  function listingThumbSrc(item) {
    if (mqMobile375.matches && item.image375) return item.image375;
    return item.image;
  }

  function syncListingsCount() {
    if (!countEl) return;
    const n = mqMobile375.matches ? LISTINGS.filter(isRowVisibleOn375).length : LISTINGS.length;
    countEl.textContent = String(n);
  }

  function syncListingThumbs() {
    if (!tbody) return;
    LISTINGS.forEach((item) => {
      const tr = tbody.querySelector(`[data-row-id="${CSS.escape(item.id)}"]`);
      const img = tr?.querySelector(".listings-table__thumb");
      if (img) img.src = encodeURI(listingThumbSrc(item));
    });
  }

  mqMobile375.addEventListener("change", () => {
    syncListingsCount();
    syncListingThumbs();
  });

  function getCheckedIds() {
    return Array.from(document.querySelectorAll(".listings-table__check:checked")).map((c) => c.dataset.rowId);
  }

  function updateSelectButton() {
    const n = getCheckedIds().length;
    if (pageSelectionCountEl) {
      pageSelectionCountEl.textContent = `Выбрано ${n} на странице:`;
    }
    if (pageActionsShell) {
      pageActionsShell.classList.toggle("page-actions__shell--expanded", n > 0);
    }
  }

  function hidePopup(el) {
    if (!el) return;
    el.hidden = true;
    el.style.left = "";
    el.style.top = "";
  }

  function positionRowMenu(anchorRect, popupEl) {
    const pad = 8;
    const gap = 6;
    const pw = popupEl.offsetWidth;
    const ph = popupEl.offsetHeight;
    let left = anchorRect.right - pw;
    let top = anchorRect.bottom + gap;
    left = Math.max(pad, Math.min(left, window.innerWidth - pw - pad));
    if (top + ph > window.innerHeight - pad) top = anchorRect.top - ph - gap;
    if (top < pad) top = anchorRect.bottom + gap;
    popupEl.style.left = `${left}px`;
    popupEl.style.top = `${top}px`;
  }

  function renderTable() {
    if (!tbody) return;
    tbody.innerHTML = "";
    LISTINGS.forEach((item, index) => {
      const tr = document.createElement("tr");
      tr.className = "listings-table__row";
      tr.dataset.rowId = item.id;
      tr.dataset.listingNarrowKeep = isRowVisibleOn375(item) ? "1" : "0";
      const thumb = encodeURI(listingThumbSrc(item));
      tr.innerHTML = `
        <td class="listings-table__cell--product">
          <div class="listings-table__product-inner">
            <div class="listings-table__product-visual">
              <input type="checkbox" class="listings-table__check" data-row-id="${item.id}" />
              <img class="listings-table__thumb" src="${thumb}" width="34" height="26" alt="" />
            </div>
            <div class="listings-table__product-main">
              <a href="#" class="listings-table__product-link">${escapeHtml(item.title)}</a>
              <p class="listings-table__product-id">№ ${escapeHtml(item.id)}</p>
            </div>
          </div>
        </td>
        <td class="listings-table__cell--sku">${escapeHtml(item.sku)}</td>
        <td>${escapeHtml(item.date)}</td>
        <td>${escapeHtml(item.condition)}</td>
        <td>
          <p class="listings-table__price-line listings-table__price-line--byn">${escapeHtml(item.priceBYN)} BYN</p>
          <p class="listings-table__price-line listings-table__price-line--usd">${escapeHtml(item.priceUSD)} USD</p>
        </td>
        <td class="listings-table__cell--status">${statusCellHtml(item, index)}</td>
        <td class="listings-table__cell--ad-views">
          <span class="listings-table__metric">
            <svg class="listings-table__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            ${escapeHtml(item.adViews)}
          </span>
        </td>
        <td class="listings-table__cell--phone-views">
          <span class="listings-table__metric">
            <svg class="listings-table__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            ${escapeHtml(item.phoneViews)}
          </span>
        </td>
        <td class="listings-table__cell--actions">
          <button type="button" class="listings-table__menu-btn" data-menu-trigger="${item.id}">
            <span class="listings-table__menu-icon">⋮</span>
            <span class="listings-table__menu-text">Изменить</span>
          </button>
        </td>`;
      tbody.appendChild(tr);
    });
    syncListingsCount();
    updateSelectButton();
  }

  if (tbody) {
    tbody.addEventListener("change", (e) => {
      const t = e.target;
      if (!t.classList.contains("listings-table__check")) return;
      updateSelectButton();
    });
  }

  document.addEventListener("click", (e) => {
    if (rowMenu && !rowMenu.hidden && !rowMenu.contains(e.target) && !e.target.closest("[data-menu-trigger]")) {
      hidePopup(rowMenu);
    }
  });

  if (tbody) {
    tbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-menu-trigger]");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      if (rowMenu) {
        rowMenu.hidden = false;
        positionRowMenu(btn.getBoundingClientRect(), rowMenu);
      }
    });
  }

  if (rowMenu) {
    rowMenu.querySelectorAll("[data-menu-action]").forEach((btn) => {
      btn.addEventListener("click", () => hidePopup(rowMenu));
    });
  }

  document.querySelector("[data-open-modal]")?.addEventListener("click", () => {
    if (modalOverlay) modalOverlay.hidden = false;
    document.getElementById("field-title")?.focus();
  });

  function clearFormErrors() {
    formAdd?.querySelectorAll(".modal-form__error").forEach((el) => {
      el.hidden = true;
      el.textContent = "";
    });
  }

  function closeModal() {
    if (modalOverlay) modalOverlay.hidden = true;
    if (formAdd) formAdd.reset();
    clearFormErrors();
  }

  const modalCloseBtn = document.getElementById("modal-close-btn");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeModal();
    });
  }

  modalOverlay?.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay && !modalOverlay.hidden) closeModal();
  });

  function showError(id, msg) {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = msg;
      el.hidden = false;
    }
  }

  if (formAdd) {
    formAdd.addEventListener("submit", (e) => {
      e.preventDefault();
      clearFormErrors();
      const title = document.getElementById("field-title").value.trim();
      const sku = document.getElementById("field-sku").value.trim();
      const price = document.getElementById("field-price").value;
      let ok = true;
      if (!title) {
        showError("error-title", "Укажите название");
        ok = false;
      }
      if (!sku) {
        showError("error-sku", "Укажите артикул");
        ok = false;
      }
      if (!price || Number(price) <= 0) {
        showError("error-price", "Укажите корректную цену");
        ok = false;
      }
      if (!ok) return;
      LISTINGS.push({
        id: String(100524680 + LISTINGS.length),
        title,
        sku,
        date: "сегодня",
        condition: "новый",
        priceBYN: "9 400",
        priceUSD: "2 322",
        status: "active",
        adViews: "910 283",
        phoneViews: "5 987",
        image: `https://picsum.photos/seed/new${LISTINGS.length}/96/96`,
      });
      renderTable();
      closeModal();
    });
  }

  renderTable();
})();
