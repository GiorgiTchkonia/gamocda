"use strict";
/**
 * მოდული 2 (სტუდენტი 2): ექიმების კატეგორიზაცია და ვიზიტის ფასი
 */
var ClinicDoctors;
(function (ClinicDoctors) {
    ClinicDoctors.SCHEDULES = [
        {
            specialty: "თერაპევტი",
            doctorName: "დრ. თამარ მაისურაძე",
            cabinet: "კაბინეტი #102",
            slots: [
                { time: "09:30", isAvailable: false, bookedBy: "ლევან გელაშვილი" },
                { time: "10:30", isAvailable: true },
                { time: "11:30", isAvailable: true },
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
                { time: "14:00", isAvailable: true }
            ]
        },
        {
            specialty: "კარდიოლოგი",
            doctorName: "დრ. დავით ჩიქოვანი",
            cabinet: "კაბინეტი #204",
            slots: [
                { time: "10:00", isAvailable: false, bookedBy: "ირაკლი ნოზაძე" },
                { time: "11:00", isAvailable: true },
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
                { time: "13:00", isAvailable: true },
                { time: "15:30", isAvailable: true }
            ]
        }
    ];
    function getConsultationPrice(specialty) {
        let price = 0;
        switch (specialty) {
            case "თერაპევტი":
                price = 50;
                break;
            case "პედიატრი":
                price = 60;
                break;
            case "კარდიოლოგი":
                price = 85;
                break;
            case "ნევროლოგი":
                price = 90;
                break;
            case "ქირურგი":
                price = 100;
                break;
            default:
                price = 50;
                break;
        }
        return price;
    }
    ClinicDoctors.getConsultationPrice = getConsultationPrice;
    function findAvailableSlots(slots) {
        const available = [];
        let index = 0;
        while (index < slots.length) {
            if (slots[index].isAvailable) {
                available.push(slots[index]);
            }
            index++;
        }
        return available;
    }
    ClinicDoctors.findAvailableSlots = findAvailableSlots;
    function getSchedule(specialty) {
        return ClinicDoctors.SCHEDULES.find((s) => s.specialty === specialty) ?? ClinicDoctors.SCHEDULES[0];
    }
    ClinicDoctors.getSchedule = getSchedule;
    function runCheck(specialty, isFirstVisitDiscount) {
        const schedule = getSchedule(specialty);
        const basePriceGel = getConsultationPrice(specialty);
        const finalPriceGel = isFirstVisitDiscount
            ? Math.round(basePriceGel * 0.9 * 100) / 100
            : basePriceGel;
        const availableSlots = findAvailableSlots(schedule.slots);
        const logs = [
            "[მოდული 2 — ექიმების კატეგორიზაცია]",
            `სპეციალობა (switch-case): ${schedule.specialty} | ${schedule.doctorName} (${schedule.cabinet})`,
            `საბაზისო ფასი: ${basePriceGel} ₾ | საბოლოო ფასი: ${finalPriceGel} ₾`
        ];
        let i = 0;
        if (availableSlots.length === 0) {
            logs.push("  თავისუფალი საათები არ არის.");
        }
        else {
            while (i < availableSlots.length) {
                logs.push(`  ✔ თავისუფალი დრო (while): ${availableSlots[i].time}`);
                i++;
            }
        }
        logs.forEach((line) => console.log(line));
        return { schedule, basePriceGel, finalPriceGel, availableSlots, logs };
    }
    ClinicDoctors.runCheck = runCheck;
})(ClinicDoctors || (ClinicDoctors = {}));
//# sourceMappingURL=doctors.js.map