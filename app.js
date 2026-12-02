(function () {
  "use strict";

  Paddle.Initialize({
    token: 'live_9d928e16d6570d282df70076fbb',
    eventCallback: function (data) {
      if (data.name === 'checkout.completed') {
        localStorage.setItem('prevexpress_pro_unlocked', 'true');
        alert('Paiement validé ! Votre Licence Pro PrevExpress HSE est activée.');
        location.reload();
      }
    }
  });

  var STORAGE_KEY = "prevexpress-hse-draft-v1";
  var LICENSE_STORAGE_KEY = "prevexpress_pro_unlocked";
  var GUMROAD_PRODUCT_ID = "beswn";
  var DEMO_MASTER_KEY = "PREV-DEMO-MASTER-2026";
  var form = document.getElementById("prevention-form");
  var riskGrid = document.getElementById("risk-grid");
  var riskDetails = document.getElementById("risk-details");
  var preview = document.getElementById("document-preview");
  var saveStatus = document.getElementById("save-status");
  var demoBanner = document.getElementById("demo-banner");
  var licenseDialog = document.getElementById("license-dialog");
  var licenseForm = document.getElementById("license-form");
  var licenseKeyInput = document.getElementById("license-key");
  var licenseFeedback = document.getElementById("license-feedback");
  var licenseDescription = document.getElementById("license-description");
  var verifyLicenseButton = document.getElementById("verify-license");
  var legalDialog = document.getElementById("legal-dialog");
  var legalDialogTitle = document.getElementById("legal-dialog-title");
  var activeStep = 0;
  var saveTimer;
  var isProUnlocked = readLicenseStatus();

  function readLicenseStatus() {
    try {
      var savedStatus = localStorage.getItem(LICENSE_STORAGE_KEY);
      if (savedStatus === null) {
        localStorage.setItem(LICENSE_STORAGE_KEY, "false");
        return false;
      }
      return savedStatus === "true";
    } catch (error) {
      console.error("Impossible de lire le statut de licence PrevExpress HSE.", error);
      return false;
    }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function fieldValue(name) {
    var field = form.elements.namedItem(name);
    return field ? field.value.trim() : "";
  }

  function riskById(id) {
    return window.PREVENTION_RISKS.find(function (risk) { return risk.id === id; });
  }

  function selectedRisks() {
    return window.PREVENTION_RISKS.filter(function (risk) {
      var checkbox = form.elements.namedItem("risk-" + risk.id);
      return checkbox && checkbox.checked;
    });
  }

  function limitDemoRisks() {
    var checkedRisks = selectedRisks();
    if (checkedRisks.length <= 1) return false;
    checkedRisks.slice(1).forEach(function (risk) {
      var checkbox = form.elements.namedItem("risk-" + risk.id);
      if (checkbox) checkbox.checked = false;
    });
    return true;
  }

  function renderRiskChoices() {
    riskGrid.innerHTML = window.PREVENTION_RISKS.map(function (risk) {
      return '<label class="risk-card" data-risk-card="' + risk.id + '">' +
        '<input type="checkbox" name="risk-' + risk.id + '" aria-label="Sélectionner le risque ' + escapeHtml(risk.title) + '">' +
        '<span class="risk-icon" aria-hidden="true">' + escapeHtml(risk.icon) + '</span>' +
        '<strong>' + escapeHtml(risk.title) + '</strong><small>' + escapeHtml(risk.subtitle) + '</small></label>';
    }).join("");
  }

  function renderRiskDetails() {
    var selected = selectedRisks();
    riskDetails.innerHTML = selected.map(function (risk) {
      return '<article class="risk-detail">' +
        '<div class="risk-detail-head"><span class="risk-icon" aria-hidden="true">' + escapeHtml(risk.icon) + '</span>' +
        '<strong>' + escapeHtml(risk.title) + '</strong><span>Mesures à confirmer sur site</span></div>' +
        '<div class="risk-content">' +
        '<label class="field"><span>Dangers identifiés</span><textarea rows="4" name="danger-' + risk.id + '">' + escapeHtml(risk.dangers) + '</textarea></label>' +
        '<label class="field"><span>Mesures — Entreprise utilisatrice</span><textarea rows="4" name="userMeasure-' + risk.id + '">' + escapeHtml(risk.userMeasures) + '</textarea></label>' +
        '<label class="field"><span>Mesures — Entreprise extérieure</span><textarea rows="4" name="contractorMeasure-' + risk.id + '">' + escapeHtml(risk.contractorMeasures) + '</textarea></label>' +
        '<label class="field"><span>EPI obligatoires associés</span><textarea rows="2" name="ppe-' + risk.id + '">' + escapeHtml(risk.ppe) + '</textarea></label>' +
        '</div></article>';
    }).join("");
    updateRiskCardStyles();
  }

  function updateRiskCardStyles() {
    window.PREVENTION_RISKS.forEach(function (risk) {
      var checkbox = form.elements.namedItem("risk-" + risk.id);
      var card = document.querySelector('[data-risk-card="' + risk.id + '"]');
      if (card && checkbox) card.classList.toggle("selected", checkbox.checked);
    });
  }

  function readForm() {
    var values = {};
    Array.prototype.forEach.call(form.elements, function (element) {
      if (!element.name) return;
      values[element.name] = element.type === "checkbox" ? element.checked : element.value;
    });
    return values;
  }

  function saveDraft() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readForm()));
      saveStatus.innerHTML = "<i></i> Brouillon sauvegardé";
    } catch (error) {
      saveStatus.innerHTML = "<i class=\"save-error\"></i> Sauvegarde indisponible";
      console.error("Impossible de sauvegarder le brouillon PrevExpress HSE.", error);
    }
  }

  function scheduleSave() {
    saveStatus.innerHTML = "<i class=\"save-pending\"></i> Enregistrement…";
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveDraft, 250);
  }

  function restoreDraft() {
    var raw;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var values = JSON.parse(raw);
      function applyValues(skipRiskCheckboxes) {
        Object.keys(values).forEach(function (name) {
          if (skipRiskCheckboxes && name.indexOf("risk-") === 0) return;
          var element = form.elements.namedItem(name);
          if (!element) return;
          if (element.type === "checkbox") element.checked = Boolean(values[name]);
          else element.value = values[name];
        });
      }
      applyValues();
      var limitedToDemoRisk = !isProUnlocked && limitDemoRisks();
      renderRiskDetails();
      applyValues(true);
      if (limitedToDemoRisk) saveDraft();
    } catch (error) {
      console.error("Impossible de restaurer le brouillon PrevExpress HSE.", error);
      saveStatus.innerHTML = "<i class=\"save-error\"></i> Brouillon illisible";
    }
  }

  function showStep(step) {
    activeStep = Math.max(0, Math.min(3, step));
    document.querySelectorAll(".wizard-panel").forEach(function (panel, index) {
      panel.classList.toggle("active", index === activeStep);
    });
    document.querySelectorAll(".stepper .step").forEach(function (button, index) {
      button.classList.toggle("active", index === activeStep);
      button.classList.toggle("complete", index < activeStep);
      button.setAttribute("aria-current", index === activeStep ? "step" : "false");
    });
    if (activeStep === 3) renderPreview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateLicenseUI() {
    demoBanner.hidden = isProUnlocked;
    if (activeStep === 3) renderPreview();
  }

  function openLicenseDialog(message) {
    licenseDescription.textContent = message || "Saisissez la clé de licence reçue après votre achat pour débloquer tous les risques et l’export sans filigrane.";
    licenseFeedback.textContent = "";
    licenseFeedback.classList.remove("success", "error");
    licenseKeyInput.value = "";
    if (!licenseDialog.open) licenseDialog.showModal();
    licenseKeyInput.focus();
  }

  function showLicenseFeedback(message, type) {
    licenseFeedback.textContent = message;
    licenseFeedback.classList.remove("success", "error");
    if (type) licenseFeedback.classList.add(type);
  }

  function activateProLicense() {
    try {
      localStorage.setItem(LICENSE_STORAGE_KEY, "true");
    } catch (error) {
      console.error("Impossible d’enregistrer la licence PrevExpress HSE.", error);
      showLicenseFeedback("La licence est valide, mais son enregistrement local a échoué. Vérifiez les paramètres de stockage de votre navigateur.", "error");
      return false;
    }
    isProUnlocked = true;
    updateLicenseUI();
    showLicenseFeedback("Licence Pro activée avec succès !", "success");
    return true;
  }

  function info(label, value, wide) {
    return '<div class="pdf-info' + (wide ? " pdf-info-wide" : "") + '"><b>' + label + ' :</b> ' + (escapeHtml(value) || "Non renseigné") + '</div>';
  }

  function renderPreview() {
    var risks = selectedRisks();
    var rows = risks.length ? risks.map(function (risk) {
      return '<tr><td class="risk-name">' + escapeHtml(risk.title) + '</td>' +
        '<td>' + escapeHtml(fieldValue("danger-" + risk.id)).replace(/\n/g, "<br>") + '</td>' +
        '<td>' + escapeHtml(fieldValue("userMeasure-" + risk.id)).replace(/\n/g, "<br>") + '</td>' +
        '<td>' + escapeHtml(fieldValue("contractorMeasure-" + risk.id)).replace(/\n/g, "<br>") + '</td></tr>';
    }).join("") : '<tr><td colspan="4">Aucun risque spécifique sélectionné. Compléter l’évaluation avec les entreprises avant le démarrage.</td></tr>';
    var ppe = risks.map(function (risk) {
      var value = fieldValue("ppe-" + risk.id);
      return value ? "<b>" + escapeHtml(risk.title) + " :</b> " + escapeHtml(value) : "";
    }).filter(Boolean).join("<br>");
    var count = parseInt(fieldValue("workerCount"), 10);
    count = Number.isFinite(count) ? Math.min(100, Math.max(1, count)) : 1;
    var attendanceRows = Array.from({ length: count }, function (_, index) {
      return "<tr><td>" + (index + 1) + "</td><td></td><td></td><td></td>";
    }).join("");

    preview.innerHTML =
      (!isProUnlocked ? '<div class="demo-watermark" aria-hidden="true">VERSION DÉMO — PREVEXPRESS HSE</div>' : '') +
      '<div class="pdf-header"><div class="pdf-brand">PrevExpress <em>HSE</em></div><div class="pdf-label">Document de prévention<br>Plan de prévention & protocole de sécurité</div></div>' +
      '<h1 class="pdf-title">Plan de prévention</h1><p class="pdf-subtitle">Document préparatoire à l’intervention — établi conjointement par l’entreprise utilisatrice et l’entreprise extérieure.</p>' +
      '<section class="pdf-section"><h3>1. Identification des entreprises et de l’intervention</h3><div class="pdf-info-grid">' +
      info("Entreprise utilisatrice", fieldValue("userCompany")) + info("Entreprise extérieure", fieldValue("contractorCompany")) +
      info("Adresse du site", fieldValue("userAddress")) + info("SIRET / RC prestataire", fieldValue("contractorId")) +
      info("Contact HSE / téléphone", [fieldValue("userContact"), fieldValue("userPhone")].filter(Boolean).join(" · ")) +
      info("Responsable intervention", fieldValue("contractorLead")) +
      info("Nature des travaux", fieldValue("workNature"), true) + info("Lieu exact sur site", fieldValue("workLocation")) +
      info("Équipe intervenante", count + " intervenant(s)") +
      info("Période et horaires", [fieldValue("startDate"), fieldValue("endDate")].filter(Boolean).join(" au ") + (fieldValue("workHours") ? " · " + fieldValue("workHours") : ""), true) +
      '</div></section>' +
      '<section class="pdf-section"><h3>2. Analyse des risques de co-activité et mesures de prévention</h3><table class="pdf-table"><thead><tr><th>Risque</th><th>Dangers identifiés</th><th>Mesures — entreprise utilisatrice</th><th>Mesures — entreprise extérieure</th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
      '<section class="pdf-section"><h3>Équipements de protection individuelle</h3><div class="pdf-ppe">' + (ppe || "EPI à définir selon l’évaluation des risques et les règles applicables sur le site.") + '</div></section>' +
      '<section class="pdf-section"><h3>3. Consignes et moyens d’urgence</h3><div class="pdf-info-grid">' +
      info("SAMU", fieldValue("emergencySamu") || "15") + info("Pompiers", fieldValue("emergencyFire") || "18") +
      info("Référent sécurité interne", fieldValue("emergencyContact")) + info("Point de rassemblement", fieldValue("assemblyPoint")) +
      info("Trousse de secours", fieldValue("firstAid")) + info("Extincteurs", fieldValue("extinguishers")) +
      '</div></section>' +
      '<section class="pdf-section"><h3>4. Validation et signatures</h3><p class="pdf-note">Les entreprises attestent avoir procédé à l’inspection commune préalable, pris connaissance des risques et défini les mesures de prévention applicables. Le présent document est à compléter et valider avant le démarrage des travaux. Il ne se substitue pas aux autorisations, permis et procédures spécifiques requis.</p><div class="pdf-signatures"><div class="pdf-sign"><strong>Entreprise utilisatrice — Donneur d’ordre</strong>Nom, date, signature et cachet :</div><div class="pdf-sign"><strong>Entreprise extérieure — Prestataire</strong>Nom, date, signature et cachet :</div></div></section>' +
      '<div class="pdf-footer"><span>PrevExpress HSE · Document préparatoire à valider conjointement</span><span>Généré le ' + new Date().toLocaleDateString("fr-FR") + '</span></div>' +
      '<section class="pdf-section pdf-attendance"><h3>Annexe — Briefing sécurité de 5 minutes · Feuille d’émargement</h3><p class="pdf-note">Sujets abordés : travaux et zones concernés · risques et mesures de prévention · EPI · consignes d’urgence et point de rassemblement · droit d’alerte et conduite à tenir en cas de situation dangereuse.</p><p class="pdf-note"><b>Intervention :</b> ' + (escapeHtml(fieldValue("workNature")) || "À renseigner") + ' &nbsp; <b>Date :</b> ' + (escapeHtml(fieldValue("startDate")) || "À renseigner") + '</p><table><thead><tr><th>N°</th><th>Nom et prénom</th><th>Entreprise</th><th>Signature</th></tr></thead><tbody>' + attendanceRows + '</tbody></table></section>';
  }

  function loadDemo() {
    var demo = {
      userCompany: "Atelier Nord Industrie", userAddress: "18 rue des Forges, 59000 Lille", userContact: "Sophie Martin", userPhone: "03 20 55 18 42",
      contractorCompany: "Maintenance Services", contractorId: "812 456 789 00024", contractorLead: "Karim Benali", workerCount: "3",
      workNature: "Remplacement du moteur et contrôle de l’extracteur d’air de l’atelier de peinture.", workLocation: "Bâtiment B — atelier peinture, extracteur E-04 en toiture", startDate: "2026-12-03", endDate: "2026-12-03", workHours: "07:30 – 16:00",
      emergencySamu: "15", emergencyFire: "18", emergencyContact: "Sophie Martin — 06 12 34 56 78", assemblyPoint: "Parking visiteurs, portail nord", firstAid: "Accueil sécurité — bâtiment A", extinguishers: "Entrées atelier et local technique",
    };
    Object.keys(demo).forEach(function (name) {
      var element = form.elements.namedItem(name);
      if (element) element.value = demo[name];
      if (element && element.type === "checkbox") element.checked = demo[name];
    });
    window.PREVENTION_RISKS.forEach(function (risk, index) {
      var checkbox = form.elements.namedItem("risk-" + risk.id);
      if (checkbox) checkbox.checked = isProUnlocked || index === 0;
    });
    renderRiskDetails();
    scheduleSave();
    showStep(0);
  }

  renderRiskChoices();
  restoreDraft();
  updateLicenseUI();

  form.addEventListener("change", function (event) {
    if (event.target.name && event.target.name.indexOf("risk-") === 0) {
      if (!isProUnlocked && event.target.checked && selectedRisks().length > 1) {
        event.target.checked = false;
        renderRiskDetails();
        scheduleSave();
        openLicenseDialog("La version Démo est limitée à un seul risque. Activez votre clé de licence pour sélectionner tous les risques, ou achetez la Version Pro.");
        return;
      }
      renderRiskDetails();
    }
    scheduleSave();
    if (activeStep === 3) renderPreview();
  });
  form.addEventListener("input", function () {
    scheduleSave();
    if (activeStep === 3) renderPreview();
  });

  document.querySelectorAll("[data-go]").forEach(function (button) {
    button.addEventListener("click", function () { showStep(Number(button.dataset.go)); });
  });
  document.querySelectorAll("[data-next]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (activeStep === 0 && !form.reportValidity()) return;
      showStep(activeStep + 1);
    });
  });
  document.querySelectorAll("[data-prev]").forEach(function (button) {
    button.addEventListener("click", function () { showStep(activeStep - 1); });
  });
  document.getElementById("load-demo").addEventListener("click", loadDemo);
  document.querySelectorAll("[data-paddle-checkout]").forEach(function (button) {
    button.addEventListener("click", function () {
      Paddle.Checkout.open({ items: [{ priceId: 'pri_01m8s8weahtvgracncf4yffr0y', quantity: 1 }] });
    });
  });
  document.getElementById("activate-license").addEventListener("click", function () {
    openLicenseDialog();
  });
  document.getElementById("close-license-dialog").addEventListener("click", function () {
    licenseDialog.close();
  });
  licenseDialog.addEventListener("click", function (event) {
    if (event.target === licenseDialog) licenseDialog.close();
  });
  document.querySelectorAll("[data-legal-link]").forEach(function (button) {
    button.addEventListener("click", function () {
      var selectedPolicy = button.dataset.legalLink;
      legalDialogTitle.textContent = button.dataset.legalTitle;
      legalDialog.querySelectorAll("[data-legal-content]").forEach(function (article) {
        article.hidden = article.dataset.legalContent !== selectedPolicy;
      });
      legalDialog.showModal();
    });
  });
  document.getElementById("close-legal-dialog").addEventListener("click", function () {
    legalDialog.close();
  });
  legalDialog.addEventListener("click", function (event) {
    if (event.target === legalDialog) legalDialog.close();
  });
  licenseForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var licenseKey = licenseKeyInput.value.trim();
    if (!licenseKey) {
      showLicenseFeedback("Saisissez votre clé de licence.", "error");
      licenseKeyInput.focus();
      return;
    }

    verifyLicenseButton.disabled = true;
    verifyLicenseButton.textContent = "Vérification…";
    showLicenseFeedback("Vérification de la clé auprès de Gumroad…");

    var verification = licenseKey === DEMO_MASTER_KEY
      ? Promise.resolve({ success: true })
      : fetch("https://api.gumroad.com/v2/licenses/verify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          product_id: GUMROAD_PRODUCT_ID,
          license_key: licenseKey,
          increment_uses_count: "false"
        }).toString()
      }).then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok) throw new Error(data.message || "La vérification Gumroad a échoué.");
          return data;
        });
      });

    verification.then(function (result) {
      if (result.success === true) {
        activateProLicense();
        return;
      }
      showLicenseFeedback(result.message || "Clé invalide ou non associée à ce produit. Vérifiez votre clé et réessayez.", "error");
    }).catch(function (error) {
      console.error("La vérification de la licence Gumroad a échoué.", error);
      showLicenseFeedback(error.message || "Impossible de joindre Gumroad. Vérifiez votre connexion puis réessayez.", "error");
    }).then(function () {
      verifyLicenseButton.disabled = false;
      verifyLicenseButton.textContent = "Vérifier et débloquer";
    });
  });
  document.getElementById("print-document").addEventListener("click", function () {
    renderPreview();
    window.print();
  });
  document.getElementById("download-pdf").addEventListener("click", function () {
    renderPreview();
    var originalTitle = document.title;
    var companyName = (fieldValue("userCompany") || "Entreprise").replace(/[<>:"/\\|?*\u0000-\u001F]/g, "").replace(/\s+/g, "_").replace(/^_+|_+$/g, "") || "Entreprise";
    var date = new Date().toISOString().slice(0, 10);
    document.title = "Plan_Prevention_" + companyName + "_" + date;
    window.print();
    document.title = originalTitle;
  });
}());
