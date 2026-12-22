"use strict";
/**
 * მოდული 1 (სტუდენტი 1): პაციენტის BMI და რისკების კალკულატორი
 */
var ClinicBMI;
(function (ClinicBMI) {
    function calculateBMI(weightKg, heightCm) {
        const heightM = heightCm / 100;
        return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
    }
    ClinicBMI.calculateBMI = calculateBMI;
    function evaluateHealthStatus(bmi) {
        if (bmi < 18.5) {
            return {
                bmi,
                status: "წონის დეფიციტი",
                riskLevel: "საშუალო",
                badgeClass: "badge-info",
                recommendation: "წონის დეფიციტი: რეკომენდებულია კალორიული და დაბალანსებული კვება, ასევე თერაპევტთან კონსულტაცია."
            };
        }
        else if (bmi >= 18.5 && bmi < 25) {
            return {
                bmi,
                status: "ნორმა",
                riskLevel: "დაბალი",
                badgeClass: "badge-success",
                recommendation: "ნორმა: BMI ჯანსაღ ფარგლებშია. შეინარჩუნეთ რეგულარული ფიზიკური აქტივობა და სწორი კვება."
            };
        }
        else if (bmi >= 25 && bmi < 30) {
            return {
                bmi,
                status: "ჭარბი წონა",
                riskLevel: "საშუალო",
                badgeClass: "badge-warning",
                recommendation: "ჭარბი წონა: სასურველია ფიზიკური დატვირთვის გაზრდა და კალორიების კონტროლი."
            };
        }
        else {
            return {
                bmi,
                status: "რისკი (სიმსუქნე)",
                riskLevel: "მაღალი",
                badgeClass: "badge-danger",
                recommendation: "მაღალი რისკი: აუცილებელია ექიმ-ენდოკრინოლოგის კონსულტაცია და მეტაბოლური კვლევები."
            };
        }
    }
    ClinicBMI.evaluateHealthStatus = evaluateHealthStatus;
    function runAnalysis(patient) {
        const bmi = calculateBMI(patient.currentWeightKg, patient.heightCm);
        const assessment = evaluateHealthStatus(bmi);
        const historyRows = [];
        const logs = [];
        logs.push("[მოდული 1 — BMI და რისკები]");
        logs.push(`პაციენტი: ${patient.fullName} | სიმაღლე: ${patient.heightCm} სმ | წონა: ${patient.currentWeightKg} კგ`);
        logs.push(`BMI: ${assessment.bmi} | სტატუსი (if/else): ${assessment.status} | რისკი: ${assessment.riskLevel}`);
        for (let i = 0; i < patient.weeklyHistory.length; i++) {
            const current = patient.weeklyHistory[i];
            const currentBMI = calculateBMI(current.weightKg, patient.heightCm);
            let deltaKg = 0;
            let outcome = "საწყისი";
            let badgeClass = "badge-info";
            if (i > 0) {
                const prev = patient.weeklyHistory[i - 1];
                deltaKg = Math.round((current.weightKg - prev.weightKg) * 10) / 10;
                const prevDist = Math.abs(calculateBMI(prev.weightKg, patient.heightCm) - 22);
                const currDist = Math.abs(currentBMI - 22);
                if (deltaKg === 0) {
                    outcome = "უცვლელი";
                    badgeClass = "badge-info";
                }
                else if (currDist < prevDist) {
                    outcome = "პროგრესი";
                    badgeClass = "badge-success";
                }
                else if (currDist > prevDist) {
                    outcome = "რეგრესი";
                    badgeClass = "badge-danger";
                }
                else {
                    outcome = "უცვლელი";
                    badgeClass = "badge-info";
                }
            }
            historyRows.push({
                week: current.week,
                dateLabel: current.dateLabel,
                weightKg: current.weightKg,
                bmi: currentBMI,
                deltaKg,
                outcome,
                badgeClass
            });
            const deltaStr = i === 0
                ? "საწყისი"
                : `${deltaKg > 0 ? "+" : ""}${deltaKg.toFixed(1)} კგ (${outcome})`;
            logs.push(`  კვირა ${current.week} (${current.dateLabel}): ${current.weightKg.toFixed(1)} კგ | ${deltaStr}`);
        }
        logs.forEach((line) => console.log(line));
        return { assessment, historyRows, logs };
    }
    ClinicBMI.runAnalysis = runAnalysis;
})(ClinicBMI || (ClinicBMI = {}));
//# sourceMappingURL=bmi.js.map