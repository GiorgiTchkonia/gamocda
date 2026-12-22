"use strict";
/**
 * გაერთიანებული პროექტი — ციფრული კლინიკის მართვის პანელი
 * აერთიანებს ClinicBMI, ClinicDoctors და ClinicPharmacy მოდულებს.
 */
const consoleLines = [];
function appendConsole(lines) {
    consoleLines.push(...lines, "-----------------------------------------------------");
    const out = document.getElementById("console-output");
    if (out) {
        out.textContent = consoleLines.join("\n");
        out.scrollTop = out.scrollHeight;
    }
}
function setupTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.tab;
            buttons.forEach((b) => {
                const isActive = b === btn;
                b.classList.toggle("active", isActive);
                b.setAttribute("aria-selected", String(isActive));
            });
            panels.forEach((panel) => {
                panel.classList.toggle("active", panel.id === `panel-${target}`);
            });
        });
    });
}
function renderBMIModule() {
    const name = document.getElementById("bmi-patient-name").value.trim();
    const heightCm = Number(document.getElementById("bmi-height").value);
    const currentWeightKg = Number(document.getElementById("bmi-weight").value);
    const w1 = Number(document.getElementById("bmi-w1").value);
    const w2 = Number(document.getElementById("bmi-w2").value);
    const w3 = Number(document.getElementById("bmi-w3").value);
    const w4 = Number(document.getElementById("bmi-w4").value);
    const alertEl = document.getElementById("bmi-alert");
    if (!name || isNaN(heightCm) || heightCm < 50 || isNaN(currentWeightKg) || currentWeightKg < 10) {
        if (alertEl) {
            alertEl.textContent = "გთხოვთ, შეიყვანოთ ვალიდური სახელი, სიმაღლე და წონა.";
            alertEl.className = "alert-box err";
        }
        return;
    }
    if (alertEl)
        alertEl.className = "alert-box";
    const summary = ClinicBMI.runAnalysis({
        fullName: name,
        heightCm,
        currentWeightKg,
        weeklyHistory: [
            { week: 1, dateLabel: "4 კვირის წინ", weightKg: w1 },
            { week: 2, dateLabel: "3 კვირის წინ", weightKg: w2 },
            { week: 3, dateLabel: "2 კვირის წინ", weightKg: w3 },
            { week: 4, dateLabel: "მიმდინარე კვირა", weightKg: w4 }
        ]
    });
    const recEl = document.getElementById("bmi-recommendation");
    const tbody = document.getElementById("bmi-history-tbody");
    const ovBmi = document.getElementById("overview-bmi");
    const ovStatus = document.getElementById("overview-bmi-status");
    const ovPatient = document.getElementById("overview-patient-name");
    if (recEl)
        recEl.textContent = summary.assessment.recommendation;
    if (ovBmi)
        ovBmi.textContent = summary.assessment.bmi.toFixed(1);
    if (ovStatus) {
        ovStatus.innerHTML = `<span class="badge ${summary.assessment.badgeClass}">${summary.assessment.status}</span>`;
    }
    if (ovPatient)
        ovPatient.textContent = name;
    if (tbody) {
        tbody.innerHTML = "";
        for (let i = 0; i < summary.historyRows.length; i++) {
            const row = summary.historyRows[i];
            const tr = document.createElement("tr");
            tr.innerHTML = `
        <td><strong>კვირა ${row.week}</strong></td>
        <td>${row.dateLabel}</td>
        <td>${row.weightKg.toFixed(1)} კგ</td>
        <td>${row.bmi.toFixed(1)}</td>
        <td>${i === 0 ? "—" : `${row.deltaKg > 0 ? "+" : ""}${row.deltaKg.toFixed(1)} კგ`}</td>
        <td><span class="badge ${row.badgeClass}">${row.outcome}</span></td>
      `;
            tbody.appendChild(tr);
        }
    }
    appendConsole(summary.logs);
}
function renderDoctorsModule(selectedTime) {
    const specialty = document.getElementById("doc-specialty")
        .value;
    const firstVisit = document.getElementById("doc-first-visit").checked;
    const slotSelect = document.getElementById("doc-slot");
    const summary = ClinicDoctors.runCheck(specialty, firstVisit);
    const ovPrice = document.getElementById("overview-visit-price");
    const ovDoc = document.getElementById("overview-doctor");
    const banner = document.getElementById("doc-info-banner");
    const slotsGrid = document.getElementById("doc-slots-grid");
    const tariffBody = document.getElementById("doc-tariff-tbody");
    if (ovPrice)
        ovPrice.textContent = `${summary.finalPriceGel} ₾`;
    if (ovDoc)
        ovDoc.textContent = `${summary.schedule.doctorName} (${summary.schedule.specialty})`;
    if (banner) {
        banner.innerHTML = `<strong>${summary.schedule.doctorName}</strong> · ${summary.schedule.cabinet} · კონსულტაცია: <strong>${summary.finalPriceGel} ლარი</strong>`;
    }
    slotSelect.innerHTML = "";
    if (summary.availableSlots.length === 0) {
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = "თავისუფალი საათი არ არის";
        slotSelect.appendChild(opt);
    }
    else {
        for (const s of summary.availableSlots) {
            const opt = document.createElement("option");
            opt.value = s.time;
            opt.textContent = `${s.time} — თავისუფალია`;
            if (selectedTime && selectedTime === s.time)
                opt.selected = true;
            slotSelect.appendChild(opt);
        }
    }
    if (slotsGrid) {
        slotsGrid.innerHTML = "";
        for (const slot of summary.schedule.slots) {
            const btn = document.createElement("button");
            btn.type = "button";
            const isSelected = slot.isAvailable && slotSelect.value === slot.time;
            btn.className = `slot-btn ${slot.isAvailable ? "available" : "booked"}${isSelected ? " selected" : ""}`;
            btn.disabled = !slot.isAvailable;
            btn.innerHTML = `
        <span class="slot-time">${slot.time}</span>
        <span class="slot-state">${slot.isAvailable ? "თავისუფალია" : "დაკავებულია"}</span>
      `;
            if (slot.isAvailable) {
                btn.addEventListener("click", () => renderDoctorsModule(slot.time));
            }
            slotsGrid.appendChild(btn);
        }
    }
    if (tariffBody) {
        tariffBody.innerHTML = "";
        for (const doc of ClinicDoctors.SCHEDULES) {
            const p = ClinicDoctors.getConsultationPrice(doc.specialty);
            const avail = ClinicDoctors.findAvailableSlots(doc.slots).length;
            const tr = document.createElement("tr");
            tr.innerHTML = `
        <td><strong>${doc.specialty}</strong></td>
        <td>${doc.doctorName}</td>
        <td>${doc.cabinet}</td>
        <td>${p} ₾</td>
        <td><span class="badge ${avail > 0 ? "badge-success" : "badge-danger"}">${avail} თავისუფალი</span></td>
      `;
            tariffBody.appendChild(tr);
        }
    }
    appendConsole(summary.logs);
}
function renderPharmacyModule() {
    const patientName = document.getElementById("rx-patient-name").value.trim() || "პაციენტი";
    const hasInsurance = document.getElementById("rx-insurance").checked;
    const hasValidPrescription = document.getElementById("rx-valid").checked;
    const isBeneficiary = document.getElementById("rx-beneficiary").checked;
    const insuranceTier = document.getElementById("rx-tier")
        .value;
    const summary = ClinicPharmacy.runCheck({
        patientName,
        hasInsurance,
        hasValidPrescription,
        isBeneficiary,
        insuranceTier
    });
    const ovTotal = document.getElementById("overview-rx-total");
    const ovStock = document.getElementById("overview-rx-stock");
    const banner = document.getElementById("rx-banner");
    const tbody = document.getElementById("rx-tbody");
    const dosageList = document.getElementById("rx-dosage-list");
    if (ovTotal)
        ovTotal.textContent = `${summary.finalTotalGel.toFixed(2)} ₾`;
    if (ovStock) {
        ovStock.textContent = `ხელმისაწვდომია: ${summary.availableCount} / ${summary.evaluatedItems.length}`;
    }
    if (banner)
        banner.textContent = summary.reason;
    if (tbody)
        tbody.innerHTML = "";
    if (dosageList)
        dosageList.innerHTML = "";
    summary.evaluatedItems.forEach(({ item, inStock, discountedPriceGel }) => {
        if (tbody) {
            const tr = document.createElement("tr");
            const badgeClass = !inStock
                ? "badge-danger"
                : item.stockQuantity <= 10
                    ? "badge-warning"
                    : "badge-success";
            tr.innerHTML = `
        <td><strong>${item.name}</strong></td>
        <td>${item.stockQuantity} ც.</td>
        <td><span class="badge ${badgeClass}">${inStock ? "ხელმისაწვდომია" : "ამოწურულია"}</span></td>
        <td>${item.unitPriceGel.toFixed(2)} ₾</td>
        <td>${inStock ? `${discountedPriceGel.toFixed(2)} ₾` : "—"}</td>
      `;
            tbody.appendChild(tr);
        }
        if (dosageList) {
            const div = document.createElement("div");
            div.className = "dosage-item";
            div.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <div style="font-size: 0.85rem; color: #526277; margin-top: 2px;">დოზირება: ${item.dosage}</div>
        </div>
        <span class="badge ${inStock ? "badge-info" : "badge-danger"}">${inStock ? "გაიცემა" : "არ არის მარაგში"}</span>
      `;
            dosageList.appendChild(div);
        }
    });
    appendConsole(summary.logs);
}
function initIntegratedClinic() {
    setupTabs();
    renderBMIModule();
    renderDoctorsModule();
    renderPharmacyModule();
    document.getElementById("bmi-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        renderBMIModule();
    });
    document.getElementById("doc-specialty")?.addEventListener("change", () => renderDoctorsModule());
    document.getElementById("doc-first-visit")?.addEventListener("change", () => renderDoctorsModule(document.getElementById("doc-slot").value));
    document.getElementById("doctors-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const patient = document.getElementById("doc-patient-name").value.trim();
        const specialty = document.getElementById("doc-specialty")
            .value;
        const chosenTime = document.getElementById("doc-slot").value;
        const alertEl = document.getElementById("doc-alert");
        if (!patient || !chosenTime) {
            if (alertEl) {
                alertEl.textContent = "მიუთითეთ პაციენტის სახელი და აირჩიეთ თავისუფალი დრო.";
                alertEl.className = "alert-box err";
            }
            return;
        }
        const schedule = ClinicDoctors.getSchedule(specialty);
        const slot = schedule.slots.find((s) => s.time === chosenTime && s.isAvailable);
        if (slot) {
            slot.isAvailable = false;
            slot.bookedBy = patient;
            if (alertEl) {
                alertEl.textContent = `დაჯავშნილია: ${patient} — ${schedule.doctorName}, ${chosenTime}.`;
                alertEl.className = "alert-box ok";
            }
            renderDoctorsModule();
        }
    });
    document.getElementById("rx-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        renderPharmacyModule();
    });
    ["rx-insurance", "rx-valid", "rx-beneficiary", "rx-tier"].forEach((id) => {
        document.getElementById(id)?.addEventListener("change", renderPharmacyModule);
    });
    document.getElementById("clear-console-btn")?.addEventListener("click", () => {
        consoleLines.length = 0;
        const out = document.getElementById("console-output");
        if (out)
            out.textContent = "";
    });
}
document.addEventListener("DOMContentLoaded", initIntegratedClinic);
//# sourceMappingURL=main.js.map