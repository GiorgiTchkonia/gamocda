/**
 * მოდული 1 (სტუდენტი 1): პაციენტის BMI და რისკების კალკულატორი
 */
namespace ClinicBMI {
  export type HealthStatus =
    | "წონის დეფიციტი"
    | "ნორმა"
    | "ჭარბი წონა"
    | "რისკი (სიმსუქნე)";

  export type RiskLevel = "დაბალი" | "საშუალო" | "მაღალი";
  export type ProgressLabel = "პროგრესი" | "რეგრესი" | "უცვლელი" | "საწყისი";

  export interface WeightRecord {
    week: number;
    dateLabel: string;
    weightKg: number;
  }

  export interface PatientProfile {
    fullName: string;
    heightCm: number;
    currentWeightKg: number;
    weeklyHistory: WeightRecord[];
  }

  export interface BMIAssessment {
    bmi: number;
    status: HealthStatus;
    riskLevel: RiskLevel;
    badgeClass: string;
    recommendation: string;
  }

  export interface WeeklyAnalysisRow {
    week: number;
    dateLabel: string;
    weightKg: number;
    bmi: number;
    deltaKg: number;
    outcome: ProgressLabel;
    badgeClass: string;
  }

  export interface BMISummary {
    assessment: BMIAssessment;
    historyRows: WeeklyAnalysisRow[];
    logs: string[];
  }

  export function calculateBMI(weightKg: number, heightCm: number): number {
    const heightM: number = heightCm / 100;
    return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
  }

  export function evaluateHealthStatus(bmi: number): BMIAssessment {
    if (bmi < 18.5) {
      return {
        bmi,
        status: "წონის დეფიციტი",
        riskLevel: "საშუალო",
        badgeClass: "badge-info",
        recommendation:
          "წონის დეფიციტი: რეკომენდებულია კალორიული და დაბალანსებული კვება, ასევე თერაპევტთან კონსულტაცია."
      };
    } else if (bmi >= 18.5 && bmi < 25) {
      return {
        bmi,
        status: "ნორმა",
        riskLevel: "დაბალი",
        badgeClass: "badge-success",
        recommendation:
          "ნორმა: BMI ჯანსაღ ფარგლებშია. შეინარჩუნეთ რეგულარული ფიზიკური აქტივობა და სწორი კვება."
      };
    } else if (bmi >= 25 && bmi < 30) {
      return {
        bmi,
        status: "ჭარბი წონა",
        riskLevel: "საშუალო",
        badgeClass: "badge-warning",
        recommendation:
          "ჭარბი წონა: სასურველია ფიზიკური დატვირთვის გაზრდა და კალორიების კონტროლი."
      };
    } else {
      return {
        bmi,
        status: "რისკი (სიმსუქნე)",
        riskLevel: "მაღალი",
        badgeClass: "badge-danger",
        recommendation:
          "მაღალი რისკი: აუცილებელია ექიმ-ენდოკრინოლოგის კონსულტაცია და მეტაბოლური კვლევები."
      };
    }
  }

  export function runAnalysis(patient: PatientProfile): BMISummary {
    const bmi: number = calculateBMI(patient.currentWeightKg, patient.heightCm);
    const assessment: BMIAssessment = evaluateHealthStatus(bmi);
    const historyRows: WeeklyAnalysisRow[] = [];
    const logs: string[] = [];

    logs.push("[მოდული 1 — BMI და რისკები]");
    logs.push(
      `პაციენტი: ${patient.fullName} | სიმაღლე: ${patient.heightCm} სმ | წონა: ${patient.currentWeightKg} კგ`
    );
    logs.push(
      `BMI: ${assessment.bmi} | სტატუსი (if/else): ${assessment.status} | რისკი: ${assessment.riskLevel}`
    );

    for (let i: number = 0; i < patient.weeklyHistory.length; i++) {
      const current: WeightRecord = patient.weeklyHistory[i];
      const currentBMI: number = calculateBMI(current.weightKg, patient.heightCm);

      let deltaKg: number = 0;
      let outcome: ProgressLabel = "საწყისი";
      let badgeClass: string = "badge-info";

      if (i > 0) {
        const prev: WeightRecord = patient.weeklyHistory[i - 1];
        deltaKg = Math.round((current.weightKg - prev.weightKg) * 10) / 10;
        const prevDist: number = Math.abs(calculateBMI(prev.weightKg, patient.heightCm) - 22);
        const currDist: number = Math.abs(currentBMI - 22);

        if (deltaKg === 0) {
          outcome = "უცვლელი";
          badgeClass = "badge-info";
        } else if (currDist < prevDist) {
          outcome = "პროგრესი";
          badgeClass = "badge-success";
        } else if (currDist > prevDist) {
          outcome = "რეგრესი";
          badgeClass = "badge-danger";
        } else {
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

      const deltaStr: string =
        i === 0
          ? "საწყისი"
          : `${deltaKg > 0 ? "+" : ""}${deltaKg.toFixed(1)} კგ (${outcome})`;
      logs.push(
        `  კვირა ${current.week} (${current.dateLabel}): ${current.weightKg.toFixed(1)} კგ | ${deltaStr}`
      );
    }

    logs.forEach((line) => console.log(line));
    return { assessment, historyRows, logs };
  }
}
