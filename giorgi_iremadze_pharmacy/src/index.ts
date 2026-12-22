/**
 * სცენარი 2: ციფრული კლინიკა (Hospital Management)
 * სტუდენტი 3: რეცეპტები და მედიკამენტების მარაგი
 *
 * კრიტერიუმები:
 * - ცვლადების ტიპები და ინტერფეისები (TypeScript strict mode)
 * - ლოგიკური ოპერატორები (&&, ||, !) დაზღვევისა და ფასდაკლების დასადგენად
 * - forEach ციკლი რეცეპტში არსებულ წამლებზე დოზირების გამოსატანად
 * - შედეგის გამოტანა კონსოლში (console.log) და HTML ეკრანზე
 */

type InsuranceTier = "საბაზისო" | "სტანდარტული" | "პრემიუმ";

interface MedicationItem {
  id: string;
  name: string;
  dosage: string;
  stockQuantity: number;
  unitPriceGel: number;
  coveredByInsurance: boolean;
}

interface PatientPrescriptionState {
  patientName: string;
  hasInsurance: boolean;
  hasValidPrescription: boolean;
  isBeneficiary: boolean;
  insuranceTier: InsuranceTier;
}

interface DiscountEvaluation {
  canReceiveDiscount: boolean;
  discountPercent: number;
  reason: string;
}

const PRESCRIPTION_MEDICATIONS: MedicationItem[] = [
  {
    id: "MED-01",
    name: "ამოქსიცილინი 500მგ",
    dosage: "1 კაფსულა 3-ჯერ დღეში, ჭამის შემდეგ (7 დღე)",
    stockQuantity: 24,
    unitPriceGel: 18.5,
    coveredByInsurance: true
  },
  {
    id: "MED-02",
    name: "იბუპროფენი 400მგ",
    dosage: "1 ტაბლეტი საჭიროების შემთხვევაში, მაქს. 2-ჯერ დღეში",
    stockQuantity: 12,
    unitPriceGel: 11.0,
    coveredByInsurance: true
  },
  {
    id: "MED-03",
    name: "ვიტამინი D3 2000 IU",
    dosage: "1 წვეთი/კაფსულა დილით 1-ჯერ დღეში (30 დღე)",
    stockQuantity: 0,
    unitPriceGel: 26.0,
    coveredByInsurance: false
  },
  {
    id: "MED-04",
    name: "ომეპრაზოლი 20მგ",
    dosage: "1 კაფსულა უზმოზე, საუზმემდე 30 წუთით ადრე (14 დღე)",
    stockQuantity: 8,
    unitPriceGel: 14.5,
    coveredByInsurance: true
  }
];

function getTierDiscountPercent(tier: InsuranceTier): number {
  if (tier === "პრემიუმ") return 60;
  if (tier === "სტანდარტული") return 40;
  return 25;
}

/**
 * ლოგიკური ოპერატორების (&&, ||, !) გამოყენებით დაზღვევისა და ფასდაკლების განსაზღვრა.
 */
function evaluateDiscountEligibility(
  state: PatientPrescriptionState
): DiscountEvaluation {
  // თუ რეცეპტი არ არის ვალიდური (! ოპერატორი), ფასდაკლება არ მოქმედებს
  if (!state.hasValidPrescription) {
    return {
      canReceiveDiscount: false,
      discountPercent: 0,
      reason: "ფასდაკლება მიუწვდომელია: ელექტრონული რეცეპტი არ არის ვალიდური."
    };
  }

  // დაზღვევა ან ბენეფიციარის სტატუსი (&& და || ოპერატორები)
  const eligible: boolean =
    state.hasValidPrescription && (state.hasInsurance || state.isBeneficiary);

  if (eligible && state.hasInsurance) {
    const tierPercent: number = getTierDiscountPercent(state.insuranceTier);
    const bonusPercent: number = state.isBeneficiary ? 10 : 0;
    const totalPercent: number = Math.min(80, tierPercent + bonusPercent);
    return {
      canReceiveDiscount: true,
      discountPercent: totalPercent,
      reason: `პაციენტს აქვს მოქმედი დაზღვევა (${state.insuranceTier}) და ვალიდური რეცეპტი — ეკუთვნის ${totalPercent}% ფასდაკლება.`
    };
  }

  if (eligible && !state.hasInsurance && state.isBeneficiary) {
    return {
      canReceiveDiscount: true,
      discountPercent: 30,
      reason:
        "პაციენტს არ აქვს კერძო დაზღვევა, მაგრამ არის ბენეფიციარი — ეკუთვნის სახელმწიფო 30% ფასდაკლება."
    };
  }

  return {
    canReceiveDiscount: false,
    discountPercent: 0,
    reason:
      "პაციენტს არ აქვს დაზღვევა და არც სოციალური პროგრამის სტატუსი — გადახდა სრული ტარიფით."
  };
}

function evaluatePharmacyOrder(state: PatientPrescriptionState): void {
  const evaluation: DiscountEvaluation = evaluateDiscountEligibility(state);

  let availableCount: number = 0;
  let rawTotalGel: number = 0;
  let finalTotalGel: number = 0;

  const logs: string[] = [];
  const log = (message: string): void => {
    logs.push(message);
    console.log(message);
  };

  log("=====================================================");
  log("ციფრული კლინიკა — სტუდენტი 3: რეცეპტები და აფთიაქი");
  log("=====================================================");
  log(`პაციენტი: ${state.patientName}`);
  log(
    `დაზღვევა: ${state.hasInsurance ? "დიახ" : "არა"} | ვალიდური რეცეპტი: ${
      state.hasValidPrescription ? "დიახ" : "არა"
    } | ბენეფიციარი: ${state.isBeneficiary ? "დიახ" : "არა"}`
  );
  log(`შედეგი (&&, ||, !): ${evaluation.reason}`);
  log("-----------------------------------------------------");
  log("რეცეპტში გაწერილი მედიკამენტები და დოზირება (forEach):");

  const medsTbody = document.getElementById("meds-tbody");
  const dosageList = document.getElementById("dosage-list");
  if (medsTbody) medsTbody.innerHTML = "";
  if (dosageList) dosageList.innerHTML = "";

  // forEach ციკლი რეცეპტის წამლებზე
  PRESCRIPTION_MEDICATIONS.forEach((med: MedicationItem, index: number) => {
    const inStock: boolean = med.stockQuantity > 0;
    const itemDiscountApplies: boolean =
      inStock &&
      evaluation.canReceiveDiscount &&
      (med.coveredByInsurance || state.isBeneficiary);

    const discountedPrice: number = itemDiscountApplies
      ? Math.round(med.unitPriceGel * (1 - evaluation.discountPercent / 100) * 100) /
        100
      : med.unitPriceGel;

    if (inStock) {
      availableCount++;
      rawTotalGel += med.unitPriceGel;
      finalTotalGel += discountedPrice;
    }

    const stockLabel: string = inStock
      ? `მარაგშია (${med.stockQuantity} ც.)`
      : "ამოწურულია (0 ც.)";

    log(
      `  ${index + 1}. ${med.name} — [${stockLabel}] | დოზირება: ${med.dosage}`
    );

    if (medsTbody) {
      const tr = document.createElement("tr");
      const badgeClass: string = !inStock
        ? "badge-danger"
        : med.stockQuantity <= 10
          ? "badge-warning"
          : "badge-success";

      tr.innerHTML = `
        <td><strong>${med.name}</strong></td>
        <td>${med.stockQuantity} ც.</td>
        <td><span class="badge ${badgeClass}">${
          inStock ? "ხელმისაწვდომია" : "ამოწურულია"
        }</span></td>
        <td>${med.unitPriceGel.toFixed(2)} ₾</td>
        <td>${inStock ? `${discountedPrice.toFixed(2)} ₾` : "—"}</td>
      `;
      medsTbody.appendChild(tr);
    }

    if (dosageList) {
      const itemDiv = document.createElement("div");
      itemDiv.className = "dosage-item";
      itemDiv.innerHTML = `
        <div>
          <strong>${med.name}</strong>
          <div style="font-size: 0.85rem; color: #526277; margin-top: 2px;">დოზირება: ${med.dosage}</div>
        </div>
        <span class="badge ${inStock ? "badge-info" : "badge-danger"}">${
          inStock ? "გაიცემა" : "არ არის მარაგში"
        }</span>
      `;
      dosageList.appendChild(itemDiv);
    }
  });

  const savedGel: number = Math.round((rawTotalGel - finalTotalGel) * 100) / 100;

  log("-----------------------------------------------------");
  log(
    `ხელმისაწვდომი წამლები: ${availableCount} / ${PRESCRIPTION_MEDICATIONS.length}`
  );
  log(
    `საერთო ღირებულება: ${rawTotalGel.toFixed(2)} ₾ | გადასახდელი: ${finalTotalGel.toFixed(
      2
    )} ₾ (დაზოგილი: ${savedGel.toFixed(2)} ₾)`
  );

  // KPI და ბანერის განახლება
  const kpiIns = document.getElementById("kpi-insurance");
  const kpiElig = document.getElementById("kpi-discount-eligibility");
  const kpiStock = document.getElementById("kpi-stock");
  const kpiRaw = document.getElementById("kpi-raw-total");
  const kpiFinal = document.getElementById("kpi-final-total");
  const kpiSaved = document.getElementById("kpi-saved-note");
  const banner = document.getElementById("eligibility-banner");
  const consoleOut = document.getElementById("console-output");

  if (kpiIns) {
    kpiIns.innerHTML = `<span class="badge ${
      state.hasInsurance ? "badge-success" : "badge-warning"
    }">${state.hasInsurance ? "დაზღვეულია" : "დაზღვევის გარეშე"}</span>`;
  }
  if (kpiElig) {
    kpiElig.textContent = evaluation.canReceiveDiscount
      ? `ფასდაკლება: ${evaluation.discountPercent}%`
      : "ფასდაკლება: არ ეკუთვნის";
  }
  if (kpiStock) {
    kpiStock.textContent = `${availableCount} / ${PRESCRIPTION_MEDICATIONS.length}`;
  }
  if (kpiRaw) kpiRaw.textContent = `${rawTotalGel.toFixed(2)} ₾`;
  if (kpiFinal) kpiFinal.textContent = `${finalTotalGel.toFixed(2)} ₾`;
  if (kpiSaved) kpiSaved.textContent = `დაზოგილი: ${savedGel.toFixed(2)} ₾`;
  if (banner) banner.textContent = evaluation.reason;
  if (consoleOut) consoleOut.textContent = logs.join("\n");
}

function initStudent3App(): void {
  const form = document.getElementById("pharmacy-form") as HTMLFormElement | null;
  const nameEl = document.getElementById("patient-name") as HTMLInputElement | null;
  const insEl = document.getElementById("has-insurance") as HTMLInputElement | null;
  const rxEl = document.getElementById("has-valid-prescription") as HTMLInputElement | null;
  const benEl = document.getElementById(
    "is-pensioner-or-chronic"
  ) as HTMLInputElement | null;
  const tierEl = document.getElementById("insurance-tier") as HTMLSelectElement | null;

  const readState = (): PatientPrescriptionState => ({
    patientName: nameEl && nameEl.value.trim() ? nameEl.value.trim() : "პაციენტი",
    hasInsurance: Boolean(insEl?.checked),
    hasValidPrescription: Boolean(rxEl?.checked),
    isBeneficiary: Boolean(benEl?.checked),
    insuranceTier: (tierEl?.value as InsuranceTier) ?? "სტანდარტული"
  });

  const refresh = (): void => {
    evaluatePharmacyOrder(readState());
  };

  refresh();

  insEl?.addEventListener("change", refresh);
  rxEl?.addEventListener("change", refresh);
  benEl?.addEventListener("change", refresh);
  tierEl?.addEventListener("change", refresh);

  form?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    refresh();
  });
}

document.addEventListener("DOMContentLoaded", initStudent3App);
