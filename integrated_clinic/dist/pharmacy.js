"use strict";
/**
 * მოდული 3 (სტუდენტი 3): რეცეპტები და მედიკამენტების მარაგი
 */
var ClinicPharmacy;
(function (ClinicPharmacy) {
    ClinicPharmacy.MEDICATIONS = [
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
    function getTierPercent(tier) {
        if (tier === "პრემიუმ")
            return 60;
        if (tier === "სტანდარტული")
            return 40;
        return 25;
    }
    function runCheck(input) {
        let canReceiveDiscount = false;
        let discountPercent = 0;
        let reason = "";
        if (!input.hasValidPrescription) {
            reason = "ფასდაკლება მიუწვდომელია: რეცეპტი არ არის ვალიდური.";
        }
        else if (input.hasValidPrescription && (input.hasInsurance || input.isBeneficiary)) {
            canReceiveDiscount = true;
            if (input.hasInsurance) {
                discountPercent = Math.min(80, getTierPercent(input.insuranceTier) + (input.isBeneficiary ? 10 : 0));
                reason = `მოქმედი დაზღვევა (${input.insuranceTier}) და ვალიდური რეცეპტი — ${discountPercent}% ფასდაკლება.`;
            }
            else if (!input.hasInsurance && input.isBeneficiary) {
                discountPercent = 30;
                reason = "სოციალური/ქრონიკული ბენეფიციარის სტატუსი — 30% ფასდაკლება.";
            }
        }
        else {
            reason = "დაზღვევისა და შეღავათის გარეშე — სტანდარტული ტარიფი.";
        }
        const evaluatedItems = [];
        let availableCount = 0;
        let rawTotalGel = 0;
        let finalTotalGel = 0;
        const logs = [
            "[მოდული 3 — რეცეპტები და მედიკამენტები]",
            `პაციენტი: ${input.patientName} | ${reason}`
        ];
        ClinicPharmacy.MEDICATIONS.forEach((med, index) => {
            const inStock = med.stockQuantity > 0;
            const applies = inStock &&
                canReceiveDiscount &&
                (med.coveredByInsurance || input.isBeneficiary);
            const discountedPriceGel = applies
                ? Math.round(med.unitPriceGel * (1 - discountPercent / 100) * 100) / 100
                : med.unitPriceGel;
            if (inStock) {
                availableCount++;
                rawTotalGel += med.unitPriceGel;
                finalTotalGel += discountedPriceGel;
            }
            evaluatedItems.push({ item: med, inStock, discountedPriceGel });
            logs.push(`  ${index + 1}. ${med.name} (${inStock ? `${med.stockQuantity} ც.` : "ამოწურულია"}) | დოზირება: ${med.dosage}`);
        });
        logs.push(`ჯამი: ${rawTotalGel.toFixed(2)} ₾ → ფასდაკლებით: ${finalTotalGel.toFixed(2)} ₾`);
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
    ClinicPharmacy.runCheck = runCheck;
})(ClinicPharmacy || (ClinicPharmacy = {}));
//# sourceMappingURL=pharmacy.js.map