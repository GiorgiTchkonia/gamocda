/**
 * მოდული 3 (სტუდენტი 3): რეცეპტები და მედიკამენტების მარაგი
 */
namespace ClinicPharmacy {
  export type InsuranceTier = "საბაზისო" | "სტანდარტული" | "პრემიუმ";

  export interface MedicationItem {
    id: string;
    name: string;
    dosage: string;
    stockQuantity: number;
    unitPriceGel: number;
    coveredByInsurance: boolean;
  }

  export interface PrescriptionInput {
    patientName: string;
    hasInsurance: boolean;
    hasValidPrescription: boolean;
    isBeneficiary: boolean;
    insuranceTier: InsuranceTier;
  }

  export interface EvaluatedMedication {
    item: MedicationItem;
    inStock: boolean;
    discountedPriceGel: number;
  }

  export interface PharmacySummary {
    canReceiveDiscount: boolean;
    discountPercent: number;
    reason: string;
    evaluatedItems: EvaluatedMedication[];
    availableCount: number;
    rawTotalGel: number;
    finalTotalGel: number;
    logs: string[];
  }

  export const MEDICATIONS: MedicationItem[] = [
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
      dosage: "1 ტაბლეტი საჭიროებისას, მაქს. 2-ჯერ დღეში",
      stockQuantity: 12,
      unitPriceGel: 11.0,
      coveredByInsurance: true
    },
    {
      id: "MED-03",
      name: "ვიტამინი D3 2000 IU",
      dosage: "1 კაფსულა დილით 1-ჯერ დღეში (30 დღე)",
      stockQuantity: 0,
      unitPriceGel: 26.0,
      coveredByInsurance: false
    },
    {
      id: "MED-04",
      name: "ომეპრაზოლი 20მგ",
      dosage: "1 კაფსულა უზმოზე, საუზმემდე 30 წუთით ადრე",
      stockQuantity: 8,
      unitPriceGel: 14.5,
      coveredByInsurance: true
    }
  ];

  function getTierPercent(tier: InsuranceTier): number {
    if (tier === "პრემიუმ") return 60;
    if (tier === "სტანდარტული") return 40;
    return 25;
  }

  export function runCheck(input: PrescriptionInput): PharmacySummary {
    let canReceiveDiscount: boolean = false;
    let discountPercent: number = 0;
    let reason: string = "";

    if (!input.hasValidPrescription) {
      reason = "ფასდაკლება მიუწვდომელია: რეცეპტი არ არის ვალიდური.";
    } else if (input.hasValidPrescription && (input.hasInsurance || input.isBeneficiary)) {
      canReceiveDiscount = true;
      if (input.hasInsurance) {
        discountPercent = Math.min(
          80,
          getTierPercent(input.insuranceTier) + (input.isBeneficiary ? 10 : 0)
        );
        reason = `მოქმედი დაზღვევა (${input.insuranceTier}) და ვალიდური რეცეპტი — ${discountPercent}% ფასდაკლება.`;
      } else if (!input.hasInsurance && input.isBeneficiary) {
        discountPercent = 30;
        reason = "სოციალური/ქრონიკული ბენეფიციარის სტატუსი — 30% ფასდაკლება.";
      }
    } else {
      reason = "დაზღვევისა და შეღავათის გარეშე — სტანდარტული ტარიფი.";
    }

    const evaluatedItems: EvaluatedMedication[] = [];
    let availableCount: number = 0;
    let rawTotalGel: number = 0;
    let finalTotalGel: number = 0;

    const logs: string[] = [
      "[მოდული 3 — რეცეპტები და მედიკამენტები]",
      `პაციენტი: ${input.patientName} | ${reason}`
    ];

    MEDICATIONS.forEach((med: MedicationItem, index: number) => {
      const inStock: boolean = med.stockQuantity > 0;
      const applies: boolean =
        inStock &&
        canReceiveDiscount &&
        (med.coveredByInsurance || input.isBeneficiary);

      const discountedPriceGel: number = applies
        ? Math.round(med.unitPriceGel * (1 - discountPercent / 100) * 100) / 100
        : med.unitPriceGel;

      if (inStock) {
        availableCount++;
        rawTotalGel += med.unitPriceGel;
        finalTotalGel += discountedPriceGel;
      }

      evaluatedItems.push({ item: med, inStock, discountedPriceGel });
      logs.push(
        `  ${index + 1}. ${med.name} (${inStock ? `${med.stockQuantity} ც.` : "ამოწურულია"}) | დოზირება: ${med.dosage}`
      );
    });

    logs.push(
      `ჯამი: ${rawTotalGel.toFixed(2)} ₾ → ფასდაკლებით: ${finalTotalGel.toFixed(2)} ₾`
    );
    logs.forEach((line) => console.log(line));

    return {
      canReceiveDiscount,
      discountPercent,
      reason,
      evaluatedItems,
      availableCount,
      rawTotalGel,
      finalTotalGel,
      logs
    };
  }
}
