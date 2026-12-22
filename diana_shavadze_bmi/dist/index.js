"use strict";
/**
 * სცენარი 2: ციფრული კლინიკა (Hospital Management)
 * სტუდენტი 1: პაციენტის BMI და რისკების კალკულატორი
 *
 * კრიტერიუმები:
 * - ცვლადების ტიპები და ინტერფეისები (TypeScript strict mode)
 * - if/else კონსტრუქცია ჯანმრთელობის სტატუსის დასადგენად (ნორმა, ჭარბი წონა, რისკი)
 * - for ციკლი წონის ბოლო 4 კვირის ისტორიაზე პროგრესი/რეგრესის დასაბეჭდად
 * - შედეგის გამოტანა როგორც ბრაუზერის კონსოლში (console.log), ისე HTML ინტერფეისში
 */
const DEFAULT_PATIENT = {
    fullName: "გიორგი ბერიძე",
    age: 34,
    heightCm: 178,
    currentWeightKg: 84.5,
    weeklyHistory: [
        { week: 1, dateLabel: "4 კვირის წინ", weightKg: 86.2 },
        { week: 2, dateLabel: "3 კვირის წინ", weightKg: 85.6 },
        { week: 3, dateLabel: "2 კვირის წინ", weightKg: 85.9 },
        { week: 4, dateLabel: "მიმდინარე კვირა", weightKg: 84.5 }
    ]
};
/**
 * სხეულის მასის ინდექსის (BMI) გამოთვლა.
 */
function calculateBMI(weightKg, heightCm) {
    const heightMeters = heightCm / 100;
    const rawBMI = weightKg / (heightMeters * heightMeters);
    return Math.round(rawBMI * 10) / 10;
}
/**
 * ჯანმრთელობის სტატუსის განსაზღვრა if / else if / else კონსტრუქციით.
 */
function evaluateHealthStatus(bmi) {
    if (bmi < 18.5) {
        return {
            bmi,
            status: "წონის დეფიციტი",
            riskLevel: "საშუალო",
            badgeClass: "badge-info",
            recommendation: "რეკომენდაცია: პაციენტს აღენიშნება წონის დეფიციტი. სასურველია კვების რაციონის გამდიდრება და თერაპევტთან ან დიეტოლოგთან კონსულტაცია."
        };
    }
    else if (bmi >= 18.5 && bmi < 25) {
        return {
            bmi,
            status: "ნორმა",
            riskLevel: "დაბალი",
            badgeClass: "badge-success",
            recommendation: "რეკომენდაცია: BMI ნორმის ფარგლებშია! შეინარჩუნეთ დაბალანსებული კვება, რეგულარული ფიზიკური აქტივობა და წელიწადში ერთხელ პროფილაქტიკური შემოწმება."
        };
    }
    else if (bmi >= 25 && bmi < 30) {
        return {
            bmi,
            status: "ჭარბი წონა",
            riskLevel: "საშუალო",
            badgeClass: "badge-warning",
            recommendation: "რეკომენდაცია: ფიქსირდება ჭარბი წონა. რეკომენდებულია ზომიერი ფიზიკური დატვირთვა (კვირაში 150 წთ), შაქრის შეზღუდვა და წონის კონტროლი."
        };
    }
    else {
        return {
            bmi,
            status: "რისკი (სიმსუქნე)",
            riskLevel: "მაღალი",
            badgeClass: "badge-danger",
            recommendation: "რეკომენდაცია: მაღალი ჯანმრთელობის რისკი! აუცილებელია ექიმ-ენდოკრინოლოგის კონსულტაცია, არტერიული წნევისა და სისხლის ანალიზების შემოწმება."
        };
    }
}
/**
 * ბოლო 4 კვირის წონის ისტორიის ანალიზი for ციკლის გამოყენებით.
 */
function analyzeWeightHistory(history, heightCm) {
    const results = [];
    for (let i = 0; i < history.length; i++) {
        const current = history[i];
        const currentBMI = calculateBMI(current.weightKg, heightCm);
        let deltaKg = 0;
        let outcome = "საწყისი";
        let badgeClass = "badge-info";
        if (i > 0) {
            const previous = history[i - 1];
            deltaKg = Math.round((current.weightKg - previous.weightKg) * 10) / 10;
            // ნორმასთან მიახლოების ლოგიკა (როცა BMI მაღალია, კლება პროგრესია; როცა დაბალია, მატება)
            const prevDistanceFromNormal = Math.abs(calculateBMI(previous.weightKg, heightCm) - 22);
            const currDistanceFromNormal = Math.abs(currentBMI - 22);
            if (deltaKg === 0) {
                outcome = "უცვლელი";
                badgeClass = "badge-info";
            }
            else if (currDistanceFromNormal < prevDistanceFromNormal) {
                outcome = "პროგრესი";
                badgeClass = "badge-success";
            }
            else if (currDistanceFromNormal > prevDistanceFromNormal) {
                outcome = "რეგრესი";
                badgeClass = "badge-danger";
            }
            else {
                outcome = "უცვლელი";
                badgeClass = "badge-info";
            }
        }
        results.push({
            week: current.week,
            dateLabel: current.dateLabel,
            weightKg: current.weightKg,
            bmi: currentBMI,
            deltaKg,
            outcome,
            badgeClass
        });
    }
    return results;
}
/**
 * BMI შკალაზე მარკერის პოზიციის (პროცენტში) გამოთვლა.
 */
function calculateMarkerPosition(bmi) {
    const minScale = 14;
    const maxScale = 40;
    const clamped = Math.min(maxScale, Math.max(minScale, bmi));
    return ((clamped - minScale) / (maxScale - minScale)) * 100;
}
/**
 * ანგარიშის ფორმირება, კონსოლში ბეჭდვა და ეკრანზე ასახვა.
 */
function runBMIAssessment(patient) {
    const bmi = calculateBMI(patient.currentWeightKg, patient.heightCm);
    const assessment = evaluateHealthStatus(bmi);
    const historyRows = analyzeWeightHistory(patient.weeklyHistory, patient.heightCm);
    const firstWeight = patient.weeklyHistory[0].weightKg;
    const lastWeight = patient.weeklyHistory[patient.weeklyHistory.length - 1].weightKg;
    const totalDelta = Math.round((lastWeight - firstWeight) * 10) / 10;
    // კონსოლის ჟურნალის შექმნა
    const logs = [];
    const log = (message) => {
        logs.push(message);
        console.log(message);
    };
    log("=====================================================");
    log("ციფრული კლინიკა — სტუდენტი 1: BMI და რისკების კალკულატორი");
    log("=====================================================");
    log(`პაციენტი: ${patient.fullName} (ასაკი: ${patient.age} წელი)`);
    log(`სიმაღლე: ${patient.heightCm} სმ | წონა: ${patient.currentWeightKg} კგ`);
    log(`გამოთვლილი BMI: ${assessment.bmi}`);
    log(`ჯანმრთელობის სტატუსი: ${assessment.status}`);
    log(`რისკის დონე: ${assessment.riskLevel}`);
    log("-----------------------------------------------------");
    log("ბოლო 4 კვირის წონის ისტორია (for ციკლი):");
    for (let i = 0; i < historyRows.length; i++) {
        const row = historyRows[i];
        const deltaText = i === 0
            ? "საწყისი ჩანაწერი"
            : `${row.deltaKg > 0 ? "+" : ""}${row.deltaKg.toFixed(1)} კგ → ${row.outcome}`;
        log(`  კვირა ${row.week} (${row.dateLabel}): ${row.weightKg.toFixed(1)} კგ | BMI: ${row.bmi.toFixed(1)} | ${deltaText}`);
    }
    log("-----------------------------------------------------");
    log(`ჯამური ცვლილება (4 კვირა): ${totalDelta > 0 ? "+" : ""}${totalDelta.toFixed(1)} კგ`);
    log(assessment.recommendation);
    // DOM ელემენტების განახლება
    const kpiBmi = document.getElementById("kpi-bmi");
    const kpiStatus = document.getElementById("kpi-status");
    const kpiRisk = document.getElementById("kpi-risk");
    const kpiWeight = document.getElementById("kpi-weight");
    const kpiPatient = document.getElementById("kpi-patient");
    const kpiDelta = document.getElementById("kpi-delta");
    const kpiTrend = document.getElementById("kpi-trend-label");
    const marker = document.getElementById("bmi-marker");
    const recBox = document.getElementById("recommendation-box");
    const tbody = document.getElementById("history-tbody");
    const bars = document.getElementById("trend-bars");
    const consoleOut = document.getElementById("console-output");
    if (kpiBmi)
        kpiBmi.textContent = assessment.bmi.toFixed(1);
    if (kpiStatus) {
        kpiStatus.innerHTML = `<span class="badge ${assessment.badgeClass}">${assessment.status}</span>`;
    }
    if (kpiRisk)
        kpiRisk.textContent = `რისკის დონე: ${assessment.riskLevel}`;
    if (kpiWeight)
        kpiWeight.textContent = `${patient.currentWeightKg.toFixed(1)} კგ`;
    if (kpiPatient)
        kpiPatient.textContent = `${patient.fullName}, ${patient.age} წ.`;
    if (kpiDelta) {
        kpiDelta.textContent = `${totalDelta > 0 ? "+" : ""}${totalDelta.toFixed(1)} კგ`;
    }
    if (kpiTrend) {
        const overallText = totalDelta < 0
            ? "წონა შემცირდა"
            : totalDelta > 0
                ? "წონა გაიზარდა"
                : "წონა უცვლელია";
        kpiTrend.textContent = `დინამიკა: ${overallText}`;
    }
    if (marker) {
        marker.style.left = `${calculateMarkerPosition(assessment.bmi)}%`;
    }
    if (recBox)
        recBox.textContent = assessment.recommendation;
    if (tbody) {
        tbody.innerHTML = "";
        for (let i = 0; i < historyRows.length; i++) {
            const row = historyRows[i];
            const tr = document.createElement("tr");
            const deltaFormatted = i === 0 ? "—" : `${row.deltaKg > 0 ? "+" : ""}${row.deltaKg.toFixed(1)} კგ`;
            tr.innerHTML = `
        <td><strong>კვირა ${row.week}</strong></td>
        <td>${row.dateLabel}</td>
        <td>${row.weightKg.toFixed(1)} კგ</td>
        <td>${row.bmi.toFixed(1)}</td>
        <td>${deltaFormatted}</td>
        <td><span class="badge ${row.badgeClass}">${row.outcome}</span></td>
      `;
            tbody.appendChild(tr);
        }
    }
    if (bars) {
        bars.innerHTML = "";
        const weights = historyRows.map((item) => item.weightKg);
        const minW = Math.min(...weights) - 1.5;
        const maxW = Math.max(...weights) + 0.5;
        const span = Math.max(maxW - minW, 1);
        for (let i = 0; i < historyRows.length; i++) {
            const row = historyRows[i];
            const percent = Math.round(((row.weightKg - minW) / span) * 100);
            const col = document.createElement("div");
            col.className = "bar-col";
            col.innerHTML = `
        <span class="bar-val">${row.weightKg.toFixed(1)} კგ</span>
        <div class="bar-fill" style="height: ${Math.max(percent, 15)}%;"></div>
        <span class="bar-label">კვირა ${row.week}</span>
      `;
            bars.appendChild(col);
        }
    }
    if (consoleOut) {
        consoleOut.textContent = logs.join("\n");
    }
}
function readNumberInput(id) {
    const el = document.getElementById(id);
    return el ? Number(el.value) : NaN;
}
function setFormValues(patient) {
    const nameEl = document.getElementById("patient-name");
    const ageEl = document.getElementById("patient-age");
    const heightEl = document.getElementById("patient-height");
    const weightEl = document.getElementById("patient-weight");
    const w1El = document.getElementById("week-1");
    const w2El = document.getElementById("week-2");
    const w3El = document.getElementById("week-3");
    const w4El = document.getElementById("week-4");
    if (nameEl)
        nameEl.value = patient.fullName;
    if (ageEl)
        ageEl.value = String(patient.age);
    if (heightEl)
        heightEl.value = String(patient.heightCm);
    if (weightEl)
        weightEl.value = String(patient.currentWeightKg);
    if (w1El)
        w1El.value = String(patient.weeklyHistory[0].weightKg);
    if (w2El)
        w2El.value = String(patient.weeklyHistory[1].weightKg);
    if (w3El)
        w3El.value = String(patient.weeklyHistory[2].weightKg);
    if (w4El)
        w4El.value = String(patient.weeklyHistory[3].weightKg);
}
function initStudent1App() {
    const form = document.getElementById("bmi-form");
    const resetBtn = document.getElementById("reset-btn");
    const errorBox = document.getElementById("form-error");
    const showError = (msg) => {
        if (!errorBox)
            return;
        if (msg) {
            errorBox.textContent = msg;
            errorBox.classList.add("visible");
        }
        else {
            errorBox.textContent = "";
            errorBox.classList.remove("visible");
        }
    };
    setFormValues(DEFAULT_PATIENT);
    runBMIAssessment(DEFAULT_PATIENT);
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const nameEl = document.getElementById("patient-name");
            const fullName = nameEl ? nameEl.value.trim() : "";
            const age = readNumberInput("patient-age");
            const heightCm = readNumberInput("patient-height");
            const currentWeightKg = readNumberInput("patient-weight");
            const w1 = readNumberInput("week-1");
            const w2 = readNumberInput("week-2");
            const w3 = readNumberInput("week-3");
            const w4 = readNumberInput("week-4");
            if (!fullName) {
                showError("გთხოვთ, შეიყვანოთ პაციენტის სახელი და გვარი.");
                return;
            }
            if (isNaN(age) || age < 1 || age > 120) {
                showError("ასაკი უნდა იყოს 1-დან 120-მდე.");
                return;
            }
            if (isNaN(heightCm) || heightCm < 50 || heightCm > 250) {
                showError("სიმაღლე უნდა იყოს 50 სმ-დან 250 სმ-მდე.");
                return;
            }
            if (isNaN(currentWeightKg) ||
                currentWeightKg < 10 ||
                currentWeightKg > 350 ||
                [w1, w2, w3, w4].some((w) => isNaN(w) || w < 10 || w > 350)) {
                showError("წონის მნიშვნელობები უნდა იყოს 10 კგ-დან 350 კგ-მდე.");
                return;
            }
            showError(null);
            const patient = {
                fullName,
                age,
                heightCm,
                currentWeightKg,
                weeklyHistory: [
                    { week: 1, dateLabel: "4 კვირის წინ", weightKg: w1 },
                    { week: 2, dateLabel: "3 კვირის წინ", weightKg: w2 },
                    { week: 3, dateLabel: "2 კვირის წინ", weightKg: w3 },
                    { week: 4, dateLabel: "მიმდინარე კვირა", weightKg: w4 }
                ]
            };
            runBMIAssessment(patient);
        });
    }
    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            showError(null);
            setFormValues(DEFAULT_PATIENT);
            runBMIAssessment(DEFAULT_PATIENT);
        });
    }
}
document.addEventListener("DOMContentLoaded", initStudent1App);
//# sourceMappingURL=index.js.map