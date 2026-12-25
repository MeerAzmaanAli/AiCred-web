(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("primary-nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("is-open", !expanded);
    });
  }

  /* ------------------------------------------------------------------------
     Customer Page: Shared Wallet Demo (Rollover -> Daily -> Top-up)
     ------------------------------------------------------------------------ */
  const walletDisplay = document.getElementById("wallet-credits-display");
  const walletResetBtn = document.getElementById("wallet-reset-btn");
  const spendBtns = document.querySelectorAll("[data-spend]");
  const orderChips = document.querySelectorAll(".wallet-order .order-chip");

  if (walletDisplay && spendBtns.length > 0) {
    const initial = { rollover: 450, daily: 2000, topup: 0 };
    let state = { ...initial };

    const renderWallet = () => {
      const total = state.rollover + state.daily + state.topup;
      walletDisplay.textContent = `${total.toLocaleString("en-IN")} cr`;
      if (orderChips.length === 3) {
        orderChips[0].textContent = `1. Rollover (${state.rollover.toLocaleString("en-IN")} cr)`;
        orderChips[1].textContent = `2. Daily (${state.daily.toLocaleString("en-IN")} cr)`;
        orderChips[2].textContent = `3. Top-up (${state.topup.toLocaleString("en-IN")} cr)`;
      }
    };

    spendBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        let cost = Number(btn.getAttribute("data-spend")) || 0;
        const total = state.rollover + state.daily + state.topup;
        if (total < cost) {
          walletDisplay.textContent = "Low balance";
          return;
        }
        const fromRollover = Math.min(state.rollover, cost);
        state.rollover -= fromRollover;
        cost -= fromRollover;

        const fromDaily = Math.min(state.daily, cost);
        state.daily -= fromDaily;
        cost -= fromDaily;

        state.topup = Math.max(0, state.topup - cost);
        renderWallet();
      });
    });

    if (walletResetBtn) {
      walletResetBtn.addEventListener("click", () => {
        state = { ...initial };
        renderWallet();
      });
    }
  }

  /* Pre-select plan in waitlist form when clicking plan cards */
  const planSelect = document.getElementById("cust-plan");
  document.querySelectorAll("[data-plan-select]").forEach((link) => {
    link.addEventListener("click", () => {
      const chosen = link.getAttribute("data-plan-select");
      if (planSelect && chosen) {
        planSelect.value = chosen;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Customer Page: Add-ons Tab Switcher
     ------------------------------------------------------------------------ */
  const tabBtns = document.querySelectorAll("[data-tab-target]");
  const tabPanels = document.querySelectorAll(".tab-panel");
  if (tabBtns.length > 0 && tabPanels.length > 0) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab-target");
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        tabPanels.forEach((panel) => {
          panel.hidden = panel.id !== targetId;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Customer Page: "What a week can buy" Plan Switcher
     ------------------------------------------------------------------------ */
  const weekData = {
    entry: {
      small: { label: "84 web pages", pct: 100 },
      flex: { label: "11 web pages", pct: 34 },
      hstd: { label: "5 web pages", pct: 20 },
      sonnet: { label: "4 web pages", pct: 16 }
    },
    standard: {
      small: { label: "424 pages (21 sites)", pct: 100 },
      flex: { label: "57 pages (2 sites)", pct: 48 },
      hstd: { label: "28 pages (1 site)", pct: 30 },
      sonnet: { label: "21 pages (1 site)", pct: 24 }
    },
    pro: {
      small: { label: "1,060 pages (53 sites)", pct: 100 },
      flex: { label: "144 pages (7 sites)", pct: 52 },
      hstd: { label: "72 pages (3 sites)", pct: 34 },
      sonnet: { label: "54 pages (2 sites)", pct: 27 }
    },
    max: {
      small: { label: "2,800 pages (140 sites)", pct: 100 },
      flex: { label: "381 pages (19 sites)", pct: 56 },
      hstd: { label: "191 pages (9 sites)", pct: 38 },
      sonnet: { label: "143 pages (7 sites)", pct: 30 }
    }
  };

  const weekButtons = document.querySelectorAll("[data-week-plan]");
  if (weekButtons.length > 0) {
    const els = {
      barSmall: document.getElementById("bar-small"),
      barFlex: document.getElementById("bar-flex"),
      barHstd: document.getElementById("bar-hstd"),
      barSonnet: document.getElementById("bar-sonnet"),
      outSmall: document.getElementById("out-small"),
      outFlex: document.getElementById("out-flex"),
      outHstd: document.getElementById("out-hstd"),
      outSonnet: document.getElementById("out-sonnet")
    };

    weekButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const plan = btn.getAttribute("data-week-plan");
        const data = weekData[plan];
        if (!data) return;

        weekButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (els.barSmall) els.barSmall.style.width = `${data.small.pct}%`;
        if (els.barFlex) els.barFlex.style.width = `${data.flex.pct}%`;
        if (els.barHstd) els.barHstd.style.width = `${data.hstd.pct}%`;
        if (els.barSonnet) els.barSonnet.style.width = `${data.sonnet.pct}%`;

        if (els.outSmall) els.outSmall.textContent = data.small.label;
        if (els.outFlex) els.outFlex.textContent = data.flex.label;
        if (els.outHstd) els.outHstd.textContent = data.hstd.label;
        if (els.outSonnet) els.outSonnet.textContent = data.sonnet.label;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Provider Page: SDK Preview Tabs & Payout Simulator
     ------------------------------------------------------------------------ */
  const sdkBtns = document.querySelectorAll("[data-sdk-tab]");
  const sdkPanels = document.querySelectorAll(".sdk-panel");
  if (sdkBtns.length > 0 && sdkPanels.length > 0) {
    sdkBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sdk-tab");
        sdkBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        sdkPanels.forEach((p) => {
          p.hidden = p.id !== id;
        });
      });
    });
  }

  const simVol = document.getElementById("sim-volume");
  const simMargin = document.getElementById("sim-margin");
  if (simVol && simMargin) {
    const volVal = document.getElementById("sim-volume-val");
    const marginVal = document.getElementById("sim-margin-val");
    const payoutEl = document.getElementById("sim-payout");
    const profitEl = document.getElementById("sim-profit");

    const updateSim = () => {
      const volume = Number(simVol.value) || 0;
      const pct = Number(simMargin.value) || 0;
      const profit = Math.round((volume * pct) / 100);
      if (volVal) volVal.textContent = `₹${volume.toLocaleString("en-IN")}`;
      if (marginVal) marginVal.textContent = `${pct}%`;
      if (payoutEl) payoutEl.textContent = `₹${volume.toLocaleString("en-IN")}`;
      if (profitEl) profitEl.textContent = `₹${profit.toLocaleString("en-IN")}`;
    };

    simVol.addEventListener("input", updateSim);
    simMargin.addEventListener("input", updateSim);
    updateSim();
  }

  /* ------------------------------------------------------------------------
     Investor Page: Utilization Toggle (100% Floor vs 50% Upside)
     ------------------------------------------------------------------------ */
  const econBtns = document.querySelectorAll("[data-econ-mode]");
  const econHeading = document.getElementById("econ-col-heading");
  const econCells = document.querySelectorAll("[data-p100]");
  if (econBtns.length > 0 && econCells.length > 0) {
    econBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-econ-mode");
        econBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (econHeading) {
          econHeading.textContent = mode === "50" ? "Profit at 50% Use" : "Profit at 100% Use";
        }
        econCells.forEach((cell) => {
          const val = cell.getAttribute(mode === "50" ? "data-p50" : "data-p100");
          cell.innerHTML = `<strong>${val}</strong>`;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Waitlist & Inquiry Forms (Client-side confirmation preview)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const role = form.getAttribute("data-contact-form");
      const emailInput = form.querySelector('input[type="email"]');
      const feedback = form.querySelector(".form-feedback");
      const email = emailInput ? emailInput.value.trim() : "";
      if (!email || !feedback) return;

      const labelMap = {
        customer: "Customer waitlist interest recorded for",
        provider: "Stage 1 SDK partner request recorded for",
        investor: "Founder briefing request recorded for"
      };

      feedback.textContent = `${labelMap[role] || "Request recorded for"} ${email}. (Static preview — connect your form endpoint before production deployment.)`;
      feedback.classList.add("is-visible");
      form.reset();
    });
  });
})();
