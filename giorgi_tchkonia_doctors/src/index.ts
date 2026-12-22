/**
 * სცენარი 2: ციფრული კლინიკა (Hospital Management)
 * სტუდენტი 2: ექიმების კატეგორიზაცია და ვიზიტის ფასი
 *
 * კრიტერიუმები:
 * - ცვლადების ტიპები და ინტერფეისები (TypeScript strict mode)
 * - switch-case სტრუქტურა კონსულტაციის საბაზისო ფასის დასადგენად
 * - while ციკლი დღის განმავლობაში თავისუფალი საათების მასივის შესამოწმებლად
 * - კონსოლში მხოლოდ ხელმისაწვდომი დროების გამოტანა (console.log) + UI ასახვა
 */

type MedicalSpecialty =
  | "თერაპევტი"
  | "პედიატრი"
  | "კარდიოლოგი"
  | "ნევროლოგი"
  | "ქირურგი";

interface TimeSlot {
  time: string;
  isAvailable: boolean;
  bookedBy?: string;
}

interface DoctorSchedule {
  specialty: MedicalSpecialty;
  doctorName: string;
  cabinet: string;
  slots: TimeSlot[];
}

interface VisitQuote {
  specialty: MedicalSpecialty;
  basePriceGel: number;
  finalPriceGel: number;
  discountGel: number;
}

const CLINIC_SCHEDULES: DoctorSchedule[] = [
  {
    specialty: "თერაპევტი",
    doctorName: "დრ. თამარ მაისურაძე",
    cabinet: "კაბინეტი #102",
    slots: [
      { time: "09:30", isAvailable: false, bookedBy: "ლევან გელაშვილი" },
      { time: "10:30", isAvailable: true },
      { time: "11:30", isAvailable: true },
      { time: "13:00", isAvailable: false, bookedBy: "მარიამ დვალი" },
      { time: "14:30", isAvailable: true },
      { time: "16:00", isAvailable: true }
    ]
  },
  {
    specialty: "პედიატრი",
    doctorName: "დრ. ეკა ჯავახიშვილი",
    cabinet: "კაბინეტი #108",
    slots: [
      { time: "09:00", isAvailable: true },
      { time: "10:00", isAvailable: false, bookedBy: "ანა ლომიძე" },
      { time: "12:00", isAvailable: true },
      { time: "14:00", isAvailable: true },
      { time: "15:30", isAvailable: false, bookedBy: "სანდრო კახიძე" }
    ]
  },
  {
    specialty: "კარდიოლოგი",
    doctorName: "დრ. დავით ჩიქოვანი",
    cabinet: "კაბინეტი #204",
    slots: [
      { time: "10:00", isAvailable: false, bookedBy: "ირაკლი ნოზაძე" },
      { time: "11:00", isAvailable: true },
      { time: "12:30", isAvailable: false, bookedBy: "ქეთი აბაშიძე" },
      { time: "15:00", isAvailable: true },
      { time: "17:00", isAvailable: true }
    ]
  },
  {
    specialty: "ნევროლოგი",
    doctorName: "დრ. ნათია ბურდული",
    cabinet: "კაბინეტი #211",
    slots: [
      { time: "09:30", isAvailable: true },
      { time: "11:30", isAvailable: false, bookedBy: "გიორგი წერეთელი" },
      { time: "13:30", isAvailable: true },
      { time: "16:30", isAvailable: true }
    ]
  },
  {
    specialty: "ქირურგი",
    doctorName: "დრ. ზურაბ ალავიძე",
    cabinet: "კაბინეტი #305",
    slots: [
      { time: "09:00", isAvailable: false, bookedBy: "ბექა ხარაიშვილი" },
      { time: "11:00", isAvailable: false, bookedBy: "თეონა მამულაშვილი" },
      { time: "13:00", isAvailable: true },
      { time: "15:30", isAvailable: true }
    ]
  }
];

/**
 * კონსულტაციის საბაზისო ფასის განსაზღვრა switch-case სტრუქტურით.
 */
function getBaseConsultationPrice(specialty: MedicalSpecialty): number {
  let basePrice: number = 0;

  switch (specialty) {
    case "თერაპევტი":
      basePrice = 50;
      break;
    case "პედიატრი":
      basePrice = 60;
      break;
    case "კარდიოლოგი":
      basePrice = 85;
      break;
    case "ნევროლოგი":
      basePrice = 90;
      break;
    case "ქირურგი":
      basePrice = 100;
      break;
    default:
      basePrice = 50;
      break;
  }

  return basePrice;
}

/**
 * ვიზიტის საბოლოო ღირებულების გამოთვლა.
 */
function calculateVisitQuote(
  specialty: MedicalSpecialty,
  isFirstVisitDiscount: boolean
): VisitQuote {
  const basePriceGel: number = getBaseConsultationPrice(specialty);
  const discountGel: number = isFirstVisitDiscount
    ? Math.round(basePriceGel * 0.1 * 100) / 100
    : 0;
  const finalPriceGel: number = basePriceGel - discountGel;

  return {
    specialty,
    basePriceGel,
    finalPriceGel,
    discountGel
  };
}

/**
 * დღის განმავლობაში თავისუფალი საათების შემოწმება while ციკლის გამოყენებით.
 */
function findAvailableTimeSlots(slots: TimeSlot[]): TimeSlot[] {
  const available: TimeSlot[] = [];
  let index: number = 0;

  while (index < slots.length) {
    const currentSlot: TimeSlot = slots[index];
    if (currentSlot.isAvailable) {
      available.push(currentSlot);
    }
    index++;
  }

  return available;
}

function getScheduleBySpecialty(specialty: MedicalSpecialty): DoctorSchedule {
  const found: DoctorSchedule | undefined = CLINIC_SCHEDULES.find(
    (item) => item.specialty === specialty
  );
  return found ?? CLINIC_SCHEDULES[0];
}

function renderScheduleDashboard(
  specialty: MedicalSpecialty,
  isFirstVisitDiscount: boolean,
  selectedTime?: string
): void {
  const schedule: DoctorSchedule = getScheduleBySpecialty(specialty);
  const quote: VisitQuote = calculateVisitQuote(specialty, isFirstVisitDiscount);
  const availableSlots: TimeSlot[] = findAvailableTimeSlots(schedule.slots);

  const logs: string[] = [];
  const log = (message: string): void => {
    logs.push(message);
    console.log(message);
  };

  log("=====================================================");
  log("ციფრული კლინიკა — სტუდენტი 2: ექიმების კატეგორიზაცია");
  log("=====================================================");
  log(`სპეციალობა (switch-case): ${schedule.specialty}`);
  log(`ექიმი: ${schedule.doctorName} (${schedule.cabinet})`);
  log(`კონსულტაციის საბაზისო ფასი: ${quote.basePriceGel} ლარი`);
  if (quote.discountGel > 0) {
    log(`პირველადი ფასდაკლება (10%): -${quote.discountGel} ლარი`);
  }
  log(`საბოლოო გადასახდელი თანხა: ${quote.finalPriceGel} ლარი`);
  log("-----------------------------------------------------");
  log("ხელმისაწვდომი თავისუფალი დროები (while ციკლი):");

  let i: number = 0;
  if (availableSlots.length === 0) {
    log("  დღეს თავისუფალი დროები აღარ არის დარჩენილი.");
  } else {
    while (i < availableSlots.length) {
      log(`  ✔ თავისუფალი დრო: ${availableSlots[i].time}`);
      i++;
    }
  }

  // KPI ბარათების განახლება
  const kpiSpec = document.getElementById("kpi-specialty");
  const kpiDoc = document.getElementById("kpi-doctor");
  const kpiBase = document.getElementById("kpi-base-price");
  const kpiFinal = document.getElementById("kpi-final-price");
  const kpiDisc = document.getElementById("kpi-discount-note");
  const kpiAvail = document.getElementById("kpi-available-count");
  const infoBox = document.getElementById("doctor-info-box");
  const slotsGrid = document.getElementById("slots-grid");
  const slotSelect = document.getElementById("slot-select") as HTMLSelectElement | null;
  const tariffBody = document.getElementById("tariff-tbody");
  const consoleOut = document.getElementById("console-output");

  if (kpiSpec) kpiSpec.textContent = schedule.specialty;
  if (kpiDoc) kpiDoc.textContent = `${schedule.doctorName} · ${schedule.cabinet}`;
  if (kpiBase) kpiBase.textContent = `${quote.basePriceGel} ₾`;
  if (kpiFinal) kpiFinal.textContent = `${quote.finalPriceGel} ₾`;
  if (kpiDisc) {
    kpiDisc.textContent =
      quote.discountGel > 0
        ? `ფასდაკლება: -${quote.discountGel} ₾ (10%)`
        : "სტანდარტული ტარიფი";
  }
  if (kpiAvail) {
    kpiAvail.textContent = `${availableSlots.length} / ${schedule.slots.length}`;
  }
  if (infoBox) {
    infoBox.innerHTML = `<strong>${schedule.doctorName}</strong> (${schedule.specialty}, ${schedule.cabinet}) — კონსულტაცია: <strong>${quote.finalPriceGel} ლარი</strong>`;
  }

  // სლოტების სელექტის განახლება
  if (slotSelect) {
    slotSelect.innerHTML = "";
    if (availableSlots.length === 0) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "თავისუფალი საათი არ არის";
      slotSelect.appendChild(opt);
    } else {
      for (const slot of availableSlots) {
        const opt = document.createElement("option");
        opt.value = slot.time;
        opt.textContent = `${slot.time} — თავისუფალია`;
        if (selectedTime && selectedTime === slot.time) {
          opt.selected = true;
        }
        slotSelect.appendChild(opt);
      }
    }
  }

  // სლოტების ვიზუალური ბადე
  if (slotsGrid) {
    slotsGrid.innerHTML = "";
    for (const slot of schedule.slots) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSelected: boolean = Boolean(
        slot.isAvailable && slotSelect && slotSelect.value === slot.time
      );
      btn.className = `slot-btn ${slot.isAvailable ? "available" : "booked"}${
        isSelected ? " selected" : ""
      }`;
      btn.disabled = !slot.isAvailable;
      btn.innerHTML = `
        <span class="slot-time">${slot.time}</span>
        <span class="slot-state">${
          slot.isAvailable ? "თავისუფალია" : `დაკავებულია (${slot.bookedBy ?? "პაციენტი"})`
        }</span>
      `;
      if (slot.isAvailable) {
        btn.addEventListener("click", () => {
          renderScheduleDashboard(specialty, isFirstVisitDiscount, slot.time);
        });
      }
      slotsGrid.appendChild(btn);
    }
  }

  // ტარიფების ცხრილი
  if (tariffBody) {
    tariffBody.innerHTML = "";
    for (const doc of CLINIC_SCHEDULES) {
      const docPrice: number = getBaseConsultationPrice(doc.specialty);
      const docAvailCount: number = findAvailableTimeSlots(doc.slots).length;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${doc.specialty}</strong></td>
        <td>${doc.doctorName}</td>
        <td>${doc.cabinet}</td>
        <td>${docPrice} ₾</td>
        <td><span class="badge ${
          docAvailCount > 0 ? "badge-success" : "badge-danger"
        }">${docAvailCount} თავისუფალი</span></td>
      `;
      tariffBody.appendChild(tr);
    }
  }

  if (consoleOut) {
    consoleOut.textContent = logs.join("\n");
  }
}

function initStudent2App(): void {
  const form = document.getElementById("booking-form") as HTMLFormElement | null;
  const specialtySelect = document.getElementById(
    "specialty-select"
  ) as HTMLSelectElement | null;
  const discountCheckbox = document.getElementById(
    "first-visit-discount"
  ) as HTMLInputElement | null;
  const slotSelect = document.getElementById("slot-select") as HTMLSelectElement | null;
  const patientInput = document.getElementById("patient-name") as HTMLInputElement | null;
  const alertBox = document.getElementById("booking-alert");

  const getCurrentSpecialty = (): MedicalSpecialty => {
    const val = specialtySelect?.value as MedicalSpecialty | undefined;
    return val ?? "თერაპევტი";
  };

  const getDiscountFlag = (): boolean => Boolean(discountCheckbox?.checked);

  const showAlert = (message: string, isError: boolean): void => {
    if (!alertBox) return;
    alertBox.textContent = message;
    alertBox.className = `booking-alert ${isError ? "err" : "ok"}`;
  };

  renderScheduleDashboard(getCurrentSpecialty(), getDiscountFlag());

  specialtySelect?.addEventListener("change", () => {
    if (alertBox) alertBox.className = "booking-alert";
    renderScheduleDashboard(getCurrentSpecialty(), getDiscountFlag());
  });

  discountCheckbox?.addEventListener("change", () => {
    renderScheduleDashboard(
      getCurrentSpecialty(),
      getDiscountFlag(),
      slotSelect?.value
    );
  });

  slotSelect?.addEventListener("change", () => {
    renderScheduleDashboard(
      getCurrentSpecialty(),
      getDiscountFlag(),
      slotSelect.value
    );
  });

  form?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    const patientName: string = patientInput ? patientInput.value.trim() : "";
    const chosenTime: string = slotSelect ? slotSelect.value : "";
    const specialty: MedicalSpecialty = getCurrentSpecialty();

    if (!patientName) {
      showAlert("გთხოვთ, მიუთითოთ პაციენტის სახელი და გვარი.", true);
      return;
    }

    if (!chosenTime) {
      showAlert("არჩეულ ექიმთან თავისუფალი დრო აღარ არის.", true);
      return;
    }

    const schedule: DoctorSchedule = getScheduleBySpecialty(specialty);
    const targetSlot: TimeSlot | undefined = schedule.slots.find(
      (s) => s.time === chosenTime && s.isAvailable
    );

    if (!targetSlot) {
      showAlert("არჩეული დრო უკვე დაკავებულია.", true);
      return;
    }

    targetSlot.isAvailable = false;
    targetSlot.bookedBy = patientName;

    const quote: VisitQuote = calculateVisitQuote(specialty, getDiscountFlag());
    console.log(
      `[დაჯავშნა] პაციენტი: ${patientName} | ${schedule.doctorName} (${specialty}) | დრო: ${chosenTime} | თანხა: ${quote.finalPriceGel} ლარი`
    );

    showAlert(
      `ვიზიტი დაჯავშნილია: ${patientName} — ${schedule.doctorName}, ${chosenTime} (${quote.finalPriceGel} ₾).`,
      false
    );

    renderScheduleDashboard(specialty, getDiscountFlag());
  });
}

document.addEventListener("DOMContentLoaded", initStudent2App);
