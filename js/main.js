/**
 * ACTIVA SPORT - JS COMPARTIDO PARA LOS 3 SEGMENTOS
 * Verifica existencia de elementos en cada vista para evitar errores.
 */

document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. RECUADRO IA ("¿Por qué?", "Aceptar", "Descartar")
     ======================================================================== */
  const aiBox = document.getElementById("ai-box");
  const btnAiWhy = document.getElementById("btn-ai-why");
  const btnAiAccept = document.getElementById("btn-ai-accept");
  const btnAiDismiss = document.getElementById("btn-ai-dismiss");
  const aiExplanation = document.getElementById("ai-explanation");
  const aiFeedback = document.getElementById("ai-feedback");

  if (btnAiWhy && aiExplanation) {
    btnAiWhy.addEventListener("click", () => {
      aiExplanation.classList.toggle("visible");
    });
  }

  if (btnAiAccept && aiFeedback) {
    btnAiAccept.addEventListener("click", () => {
      aiFeedback.textContent = "✓ Recomendación aceptada y aplicada a tu sesión.";
    });
  }

  if (btnAiDismiss && aiBox) {
    btnAiDismiss.addEventListener("click", () => {
      aiBox.style.display = "none";
    });
  }

  /* ========================================================================
     2. CHIPS INTERACTIVOS
     ======================================================================== */
  const chips = document.querySelectorAll(".chip");
  if (chips.length > 0) {
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("active");
      });
    });
  }

  /* ========================================================================
     3. FLUJO GUIADO EN 3 PASOS (SEGMENTO 2 Y SEGMENTO 3)
     ======================================================================== */
  const step1 = document.getElementById("step-1");
  const step2 = document.getElementById("step-2");
  const step3 = document.getElementById("step-3");
  const progressFill = document.getElementById("step-progress-fill");
  const progressBadge = document.getElementById("step-progress-badge");
  const progressHeading = document.getElementById("step-progress-heading");

  const btnNext2 = document.getElementById("btn-next-2");
  const btnPrev1 = document.getElementById("btn-prev-1");
  const btnNext3 = document.getElementById("btn-next-3");
  const btnResetSteps = document.getElementById("btn-reset-steps");

  const activitySelect = document.getElementById("activity-select");
  const venueSelect = document.getElementById("venue-select");
  const dateInput = document.getElementById("session-date");
  const summaryEl = document.getElementById("booking-summary");

  let chosenModality = "Con monitor / apoyo de bienvenida";
  let chosenSlot = "10:30 a. m. · Horario tranquilo";

  const choicePills = document.querySelectorAll(".pill-choice");
  if (choicePills.length > 0) {
    choicePills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const group = pill.parentElement;
        if (group) {
          group.querySelectorAll(".pill-choice").forEach((el) => el.classList.remove("selected"));
        }
        pill.classList.add("selected");
        if (pill.dataset.modality) chosenModality = pill.dataset.modality;
        if (pill.dataset.slot) chosenSlot = pill.dataset.slot;
      });
    });
  }

  function goToStep(num) {
    if (!step1 || !step2 || !step3) return;
    step1.classList.add("hidden-step");
    step2.classList.add("hidden-step");
    step3.classList.add("hidden-step");

    if (num === 1) {
      step1.classList.remove("hidden-step");
      if (progressFill) progressFill.style.width = "33%";
      if (progressBadge) progressBadge.textContent = "Paso 1 de 3 · 33%";
      if (progressHeading) progressHeading.textContent = "Actividad y modalidad";
    } else if (num === 2) {
      step2.classList.remove("hidden-step");
      if (progressFill) progressFill.style.width = "66%";
      if (progressBadge) progressBadge.textContent = "Paso 2 de 3 · 66%";
      if (progressHeading) progressHeading.textContent = "Día y franja de baja afluencia";
    } else if (num === 3) {
      step3.classList.remove("hidden-step");
      if (progressFill) progressFill.style.width = "100%";
      if (progressBadge) progressBadge.textContent = "Paso 3 de 3 · 100%";
      if (progressHeading) progressHeading.textContent = "Confirmación e insignia";

      if (summaryEl && activitySelect && venueSelect) {
        const dateVal = dateInput && dateInput.value ? dateInput.value : "Próxima fecha";
        summaryEl.textContent = `${activitySelect.value} · ${chosenModality} en ${venueSelect.value} (${dateVal} · ${chosenSlot}).`;
      }
    }
  }

  if (btnNext2) btnNext2.addEventListener("click", () => goToStep(2));
  if (btnPrev1) btnPrev1.addEventListener("click", () => goToStep(1));
  if (btnNext3) btnNext3.addEventListener("click", () => goToStep(3));
  if (btnResetSteps) btnResetSteps.addEventListener("click", () => goToStep(1));

  /* ========================================================================
     4. ACCESIBILIDAD A+, A-, ALTO CONTRASTE Y MICRÓFONO (SEGMENTO 3)
     ======================================================================== */
  const btnFontPlus = document.getElementById("btn-font-plus");
  const btnFontMinus = document.getElementById("btn-font-minus");
  const btnHighContrast = document.getElementById("btn-high-contrast");
  const appShell = document.querySelector(".app-shell");
  let scale = 1.0;

  if (btnFontPlus && appShell) {
    btnFontPlus.addEventListener("click", () => {
      if (scale < 1.35) {
        scale = Number((scale + 0.1).toFixed(2));
        appShell.style.setProperty("--font-scale", `${scale}rem`);
      }
    });
  }

  if (btnFontMinus && appShell) {
    btnFontMinus.addEventListener("click", () => {
      if (scale > 0.85) {
        scale = Number((scale - 0.1).toFixed(2));
        appShell.style.setProperty("--font-scale", `${scale}rem`);
      }
    });
  }

  if (btnHighContrast) {
    btnHighContrast.addEventListener("click", () => {
      document.body.classList.toggle("high-contrast");
    });
  }

  const btnMic = document.getElementById("btn-mic");
  const micStatus = document.getElementById("mic-status");
  const btnRepeat = document.getElementById("btn-repeat");
  const btnCancel = document.getElementById("btn-cancel");
  let micTimeout = null;

  if (btnMic && micStatus) {
    btnMic.addEventListener("click", () => {
      if (micTimeout) clearTimeout(micTimeout);
      micStatus.textContent = "🎙️ Escuchando...";
      btnMic.disabled = true;

      micTimeout = setTimeout(() => {
        micStatus.textContent =
          "🔊 Asistente: La Sede San Borja cuenta con rampa suave, ascensor amplio y asistencia en recepción.";
        btnMic.disabled = false;
      }, 2000);
    });
  }

  if (btnRepeat && micStatus) {
    btnRepeat.addEventListener("click", () => {
      micStatus.textContent =
        "🔊 Repitiendo: La Sede San Borja cuenta con rampa suave, ascensor amplio y asistencia en recepción.";
    });
  }

  if (btnCancel && micStatus) {
    btnCancel.addEventListener("click", () => {
      if (micTimeout) clearTimeout(micTimeout);
      if (btnMic) btnMic.disabled = false;
      micStatus.textContent = "Asistente detenido. Presiona el micrófono cuando desees hablar.";
    });
  }
});
