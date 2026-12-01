(function () {
  const packagesGrid = document.getElementById("packagesGrid");
  const hikesGrid = document.getElementById("hikesGrid");
  const cabRatesBody = document.getElementById("cabRatesBody");
  const seasonValidityText = document.getElementById("seasonValidityText");
  const faqList = document.getElementById("faqList");

  const activeFilterInfo = document.getElementById("activeFilterInfo");
  const filterResultCount = document.getElementById("filterResultCount");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  const detailModal = document.getElementById("detailModal");
  const detailModalBody = document.getElementById("detailModalBody");
  const quoteModal = document.getElementById("quoteModal");
  const qPackageInput = document.getElementById("qPackage");

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const backToTopBtn = document.getElementById("backToTopBtn");

  let activeCategory = "all";
  let activeDuration = "all";
  let activeTheme = "all";

  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  function buildWhatsAppUrl(message) {
    return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
  }

  function renderPackages() {
    const filtered = PACKAGES.filter((pkg) => {
      const catMatch = activeCategory === "all" || pkg.categories.includes(activeCategory);
      const durMatch = activeDuration === "all" || pkg.durationBucket === activeDuration;
      const themeMatch = activeTheme === "all" || pkg.categories.includes(activeTheme);
      return catMatch && durMatch && themeMatch;
    });

    if (activeCategory !== "all" || activeDuration !== "all" || activeTheme !== "all") {
      activeFilterInfo.hidden = false;
      filterResultCount.textContent = `Showing ${filtered.length} of ${PACKAGES.length} Sikkim & Darjeeling packages`;
    } else {
      activeFilterInfo.hidden = true;
    }

    if (filtered.length === 0) {
      packagesGrid.innerHTML = `
        <div class="col-span-full text-center p-8 bg-pine-50 rounded-2xl border border-emerald-900/10">
          <h3 class="font-heading font-bold text-lg text-pine-950 mb-1">No exact package match for that combination</h3>
          <p class="text-sm text-slate-600 mb-4">Every Truegridleaf trip is 100% customizable! Request a tailored itinerary or reset filters.</p>
          <button type="button" class="min-h-[42px] px-5 rounded-full bg-pine-800 text-white font-semibold text-sm" id="inlineResetBtn">Show All Packages</button>
        </div>
      `;
      document.getElementById("inlineResetBtn")?.addEventListener("click", resetAllFilters);
      return;
    }

    packagesGrid.innerHTML = filtered
      .map(
        (pkg) => `
      <article class="bg-white border border-emerald-900/10 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md hover:-translate-y-1 transition">
        <div class="relative aspect-[16/10] bg-pine-900 overflow-hidden">
          <img src="${pkg.image}" alt="${pkg.title}" width="800" height="500" class="w-full h-full object-cover" loading="lazy" decoding="async" onerror="this.src='${FALLBACK_SVG}'" />
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold bg-pine-950/85 text-white">${pkg.duration}</span>
          <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold bg-saffron-500 text-pine-950">${pkg.badge}</span>
        </div>
        <div class="p-5 flex flex-col flex-1">
          <div class="flex justify-between text-[11px] font-bold uppercase text-pine-700 mb-1.5">
            <span>${pkg.region}</span>
            <span>Direct Rate</span>
          </div>
          <h3 class="font-heading font-bold text-lg text-slate-900 mb-1.5">${pkg.title}</h3>
          <p class="text-xs sm:text-sm text-slate-600 mb-3">${pkg.places}</p>
          <div class="flex flex-wrap gap-1.5 mb-4">
            <span class="px-2 py-0.5 rounded bg-pine-50 text-pine-800 text-[11px] font-semibold">Hotel</span>
            <span class="px-2 py-0.5 rounded bg-pine-50 text-pine-800 text-[11px] font-semibold">Private Cab</span>
            <span class="px-2 py-0.5 rounded bg-pine-50 text-pine-800 text-[11px] font-semibold">Meals</span>
            <span class="px-2 py-0.5 rounded bg-pine-50 text-pine-800 text-[11px] font-semibold">Permits</span>
          </div>
          <div class="mt-auto pt-3 border-t border-slate-100 flex items-baseline justify-between mb-3.5">
            <div>
              <strong class="text-xl font-extrabold text-pine-900">${formatINR(pkg.tiers.budget)}</strong>
              <small class="text-xs text-slate-500">/ person</small>
            </div>
            <span class="text-xs text-slate-500 line-through">OTA: ${formatINR(pkg.otaPrice)}</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" class="min-h-[42px] rounded-full border border-pine-800 text-pine-800 font-semibold text-xs sm:text-sm hover:bg-pine-50 transition" data-view-pkg="${pkg.id}">View Itinerary</button>
            <button type="button" class="min-h-[42px] rounded-full bg-saffron-500 hover:bg-saffron-400 text-pine-950 font-bold text-xs sm:text-sm transition" data-quote-pkg="${pkg.title}">Get Direct Quote</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderHikes() {
    hikesGrid.innerHTML = DAILY_HIKES.map(
      (hike) => `
      <article class="bg-white/5 border border-white/15 rounded-2xl overflow-hidden flex flex-col">
        <div class="aspect-[16/10] bg-pine-900 overflow-hidden">
          <img src="${hike.image}" alt="${hike.title}" width="800" height="500" class="w-full h-full object-cover" loading="lazy" decoding="async" onerror="this.src='${FALLBACK_SVG}'" />
        </div>
        <div class="p-5 flex flex-col flex-1">
          <div class="flex justify-between text-xs font-bold text-saffron-400 mb-1.5">
            <span>${hike.duration}</span>
            <span>${hike.difficulty}</span>
          </div>
          <h3 class="font-heading font-bold text-lg text-white mb-1.5">${hike.title}</h3>
          <p class="text-xs sm:text-sm text-emerald-100/80 mb-4 flex-1">${hike.summary}</p>
          <div class="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
            <strong class="text-saffron-400 text-base">From ${formatINR(hike.price)}</strong>
            <button type="button" class="min-h-[40px] px-4 rounded-full bg-saffron-500 hover:bg-saffron-400 text-pine-950 font-bold text-xs sm:text-sm transition" data-view-hike="${hike.id}">Trail Details</button>
          </div>
        </div>
      </article>
    `
    ).join("");
  }

  function renderCabSeason(seasonKey) {
    const season = CAB_SEASONS[seasonKey] || CAB_SEASONS.off;
    seasonValidityText.textContent = season.label;
    cabRatesBody.innerHTML = season.rows
      .map(
        (r) => `
      <tr>
        <td class="py-3 px-3 text-slate-700">${r.route}</td>
        <td class="py-3 px-3 font-bold text-pine-900 whitespace-nowrap">${r.suv}</td>
        <td class="py-3 px-3 font-bold text-pine-900 whitespace-nowrap">${r.small}</td>
      </tr>
    `
      )
      .join("");
  }

  function renderFaqs() {
    faqList.innerHTML = FAQS.map(
      (item, idx) => `
      <div class="border border-slate-200 rounded-xl bg-white overflow-hidden">
        <button type="button" class="faq-trigger w-full text-left px-4 py-3.5 font-semibold text-sm sm:text-base text-slate-900 flex justify-between items-center gap-3 min-h-[48px]" aria-expanded="${idx === 0 ? "true" : "false"}" data-faq-index="${idx}">
          <span>${item.q}</span>
          <span class="text-lg font-bold text-pine-800 shrink-0">${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed" ${idx === 0 ? "" : "hidden"}>${item.a}</div>
      </div>
    `
    ).join("");
  }

  function openPackageModal(pkgId) {
    const pkg = PACKAGES.find((p) => p.id === pkgId);
    if (!pkg) return;

    let selectedTier = "budget";
    const renderModalContent = () => {
      const price = pkg.tiers[selectedTier];
      const waMsg = `Hi Truegridleaf, I'm interested in "${pkg.title}" (${pkg.duration}) — ${selectedTier.toUpperCase()} tier (${formatINR(price)}/person). Please share availability & direct quote.`;

      detailModalBody.innerHTML = `
        <div class="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-pine-900 mb-4">
          <img class="w-full h-full object-cover" src="${pkg.image}" alt="${pkg.title}" onerror="this.src='${FALLBACK_SVG}'" />
        </div>
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase bg-pine-100 text-pine-700 mb-2">${pkg.region} • ${pkg.duration}</span>
        <h3 id="detailModalTitle" class="font-display text-2xl font-bold text-pine-950 mb-1.5">${pkg.title}</h3>
        <p class="text-xs sm:text-sm text-slate-600 mb-3"><strong>Covers:</strong> ${pkg.places}</p>

        <div class="flex flex-wrap gap-2 my-3" role="group" aria-label="Select stay tier">
          <button type="button" class="tier-btn min-h-[40px] ${selectedTier === "budget" ? "active" : ""}" data-tier="budget">Budget • ${formatINR(pkg.tiers.budget)}</button>
          <button type="button" class="tier-btn min-h-[40px] ${selectedTier === "standard" ? "active" : ""}" data-tier="standard">Standard 3★ • ${formatINR(pkg.tiers.standard)}</button>
          <button type="button" class="tier-btn min-h-[40px] ${selectedTier === "luxury" ? "active" : ""}" data-tier="luxury">Luxury • ${formatINR(pkg.tiers.luxury)}</button>
        </div>

        <h3 class="font-heading font-bold text-base text-pine-950 mt-4 mb-2">Day-by-Day Itinerary</h3>
        <div class="space-y-2 mb-4">
          ${pkg.itinerary
            .map(
              (d) => `
            <div class="border border-emerald-900/10 rounded-xl p-3 bg-pine-50">
              <strong class="block text-sm text-pine-900 mb-0.5">${d.day}</strong>
              <span class="text-xs sm:text-sm text-slate-700">${d.detail}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm mb-5">
          <div>
            <strong class="block text-pine-900 mb-1">What's Included</strong>
            <ul class="list-disc pl-4 space-y-1 text-slate-700">${pkg.inclusions.map((i) => `<li>${i}</li>`).join("")}</ul>
          </div>
          <div>
            <strong class="block text-pine-900 mb-1">Exclusions</strong>
            <ul class="list-disc pl-4 space-y-1 text-slate-700">${pkg.exclusions.map((e) => `<li>${e}</li>`).join("")}</ul>
          </div>
        </div>

        <div class="flex flex-wrap gap-2.5">
          <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="min-h-[44px] px-5 rounded-full bg-[#25d366] text-pine-950 font-bold text-sm inline-flex items-center justify-center">Book via WhatsApp (${formatINR(price)}/pp)</a>
          <button type="button" class="min-h-[44px] px-5 rounded-full bg-saffron-500 text-pine-950 font-bold text-sm" id="modalQuoteBtn">Customize This Trip</button>
          <a href="tel:+91${TRUEGRIDLEAF_PHONE}" class="min-h-[44px] px-5 rounded-full border border-pine-800 text-pine-800 font-semibold text-sm inline-flex items-center justify-center">Call 9582113764</a>
        </div>
      `;

      detailModalBody.querySelectorAll("[data-tier]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTier = btn.dataset.tier;
          renderModalContent();
        });
      });

      document.getElementById("modalQuoteBtn")?.addEventListener("click", () => {
        closeModal(detailModal);
        openQuoteModal(`${pkg.title} (${selectedTier.toUpperCase()})`);
      });
    };

    renderModalContent();
    openModal(detailModal);
  }

  function openHikeModal(hikeId) {
    const hike = DAILY_HIKES.find((h) => h.id === hikeId);
    if (!hike) return;

    const waMsg = `Hi Truegridleaf, I want to book the "${hike.title}" (${hike.duration}, from ${formatINR(hike.price)}).`;

    detailModalBody.innerHTML = `
      <div class="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-pine-900 mb-4">
        <img class="w-full h-full object-cover" src="${hike.image}" alt="${hike.title}" onerror="this.src='${FALLBACK_SVG}'" />
      </div>
      <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase bg-pine-100 text-pine-700 mb-2">${hike.location} • ${hike.duration} • ${hike.difficulty}</span>
      <h3 id="detailModalTitle" class="font-display text-2xl font-bold text-pine-950 mb-2">${hike.title}</h3>
      <p class="text-sm text-slate-700 mb-4">${hike.summary}</p>
      <div class="border border-emerald-900/10 rounded-xl p-4 bg-pine-50 mb-5">
        <strong class="block text-sm text-pine-900 mb-2">Trail Highlights &amp; Inclusions</strong>
        <ul class="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
          ${hike.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
      <div class="flex flex-wrap gap-2.5">
        <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="min-h-[44px] px-5 rounded-full bg-[#25d366] text-pine-950 font-bold text-sm inline-flex items-center justify-center">Book Hike on WhatsApp (From ${formatINR(hike.price)})</a>
        <button type="button" class="min-h-[44px] px-5 rounded-full bg-saffron-500 text-pine-950 font-bold text-sm" id="hikeQuoteBtn">Request Custom Date</button>
      </div>
    `;

    document.getElementById("hikeQuoteBtn")?.addEventListener("click", () => {
      closeModal(detailModal);
      openQuoteModal(hike.title);
    });

    openModal(detailModal);
  }

  let lastFocusedEl = null;

  function openModal(modalEl) {
    lastFocusedEl = document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    modalEl.querySelector("[data-close-modal]")?.focus();
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openQuoteModal(topic) {
    qPackageInput.value = topic || "Custom Sikkim & Darjeeling Tour";
    document.getElementById("quoteFeedback").textContent = "";
    openModal(quoteModal);
  }

  function setCategoryFilter(category) {
    activeCategory = category;
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      const isMatch = pill.dataset.filter === category;
      pill.classList.toggle("active", isMatch);
      pill.setAttribute("aria-selected", String(isMatch));
    });
    renderPackages();
  }

  function resetAllFilters() {
    activeCategory = "all";
    activeDuration = "all";
    activeTheme = "all";
    document.getElementById("searchDest").value = "all";
    document.getElementById("searchDuration").value = "all";
    document.getElementById("searchTheme").value = "all";
    setCategoryFilter("all");
  }

  // Event Listeners
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => setCategoryFilter(pill.dataset.filter));
  });

  document.querySelectorAll("[data-quick-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setCategoryFilter(btn.dataset.quickFilter);
      document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-footer-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      setCategoryFilter(link.dataset.footerFilter);
    });
  });

  resetFiltersBtn?.addEventListener("click", resetAllFilters);

  function handoffToWhatsApp(feedbackId, msg, label) {
    const url = buildWhatsAppUrl(msg);
    document.getElementById(feedbackId).innerHTML =
      `${label} <a href="${url}" target="_blank" rel="noopener noreferrer" class="underline">Open WhatsApp now ↗</a>`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  document.getElementById("tripSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    activeDuration = document.getElementById("searchDuration").value;
    activeTheme = document.getElementById("searchTheme").value;
    setCategoryFilter(document.getElementById("searchDest").value);
    document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
  });

  packagesGrid.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-view-pkg]");
    const quoteBtn = e.target.closest("[data-quote-pkg]");
    if (viewBtn) openPackageModal(viewBtn.dataset.viewPkg);
    if (quoteBtn) openQuoteModal(quoteBtn.dataset.quotePkg);
  });

  hikesGrid.addEventListener("click", (e) => {
    const hikeBtn = e.target.closest("[data-view-hike]");
    if (hikeBtn) openHikeModal(hikeBtn.dataset.viewHike);
  });

  document.querySelectorAll(".season-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".season-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderCabSeason(tab.dataset.season);
    });
  });

  faqList.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!expanded));
    trigger.lastElementChild.textContent = expanded ? "+" : "−";
    trigger.nextElementSibling.hidden = expanded;
  });

  document.querySelectorAll("[data-open-quote]").forEach((btn) => {
    btn.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      openQuoteModal(btn.dataset.quoteTopic);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  [detailModal, quoteModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!detailModal.hidden) closeModal(detailModal);
      if (!quoteModal.hidden) closeModal(quoteModal);
    }
  });

  // Mobile Menu
  mobileMenuBtn?.addEventListener("click", () => {
    const nextOpen = mobileDrawer.hidden;
    mobileDrawer.hidden = !nextOpen;
    mobileMenuBtn.setAttribute("aria-expanded", String(nextOpen));
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("quoteModalForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = `Hi Truegridleaf! Name: ${document.getElementById("qName").value.trim()}, Phone: ${document.getElementById("qPhone").value.trim()}. Package: ${qPackageInput.value.trim()}. Travel Date: ${document.getElementById("qDate").value || "Flexible"}. Best time to call: ${document.getElementById("qCallTime").value}. Notes: ${document.getElementById("qNotes").value.trim() || "Standard itinerary"}`;
    handoffToWhatsApp("quoteFeedback", msg, "Quote ready!");
  });

  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = `Hi Truegridleaf! Inquiry from ${document.getElementById("cName").value.trim()} (${document.getElementById("cPhone").value.trim()}). Travelers: ${document.getElementById("cGuests").value}, Date: ${document.getElementById("cDate").value || "Flexible"}. Details: ${document.getElementById("cMessage").value.trim() || "Need customized Sikkim tour"}`;
    handoffToWhatsApp("contactFeedback", msg, "Inquiry prepared!");
  });

  window.addEventListener("scroll", () => {
    backToTopBtn.hidden = window.scrollY < 450;
  }, { passive: true });
  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Ensure static images also fall back cleanly on network errors
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== FALLBACK_SVG) img.src = FALLBACK_SVG;
    });
  });

  // Initial Render
  renderPackages();
  renderHikes();
  renderCabSeason("off");
  renderFaqs();
})();
