import { Vehicle } from "@/types/Vehicle";

export const isTollFreeDate = (date: Date): boolean => {
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate();

        if (year == 2013)
        {
            if (month == 1 && day == 1 ||
                month == 3 && (day == 28 || day == 29) ||
                month == 4 && (day == 1 || day == 30) ||
                month == 5 && (day == 1 || day == 8 || day == 9) ||
                month == 6 && (day == 5 || day == 6 || day == 21) ||
                month == 7 ||
                month == 11 && day == 1 ||
                month == 12 && (day == 24 || day == 25 || day == 26 || day == 31))
            {
                return true;
            }
        }
        return false;
};

const isTollFreeVehicle = (vehicle: Vehicle): boolean => {
    if(!vehicle ) return false;
    return vehicle.tollFree;
};


const calculateSingleToll = (date: Date, vehicle: Vehicle): number => {
  console.log(vehicle.type)
if (isTollFreeDate(date) || isTollFreeVehicle(vehicle)) return 0;
    console.log(date, vehicle)
    const hour = date.getHours();
    const minute = date.getMinutes();

        if (hour == 6 && minute >= 0 && minute <= 29) return 8;
        else if (hour == 6 && minute >= 30 && minute <= 59) return 13;
        else if (hour == 7 && minute >= 0 && minute <= 59) return 18;
        else if (hour == 8 && minute >= 0 && minute <= 29) return 13;
        else if (hour >= 8 && hour <= 14 && minute >= 30 && minute <= 59) return 8;
        else if (hour == 15 && minute >= 0 && minute <= 29) return 13;
        else if (hour == 15 && minute >= 0 || hour == 16 && minute <= 59) return 18;
        else if (hour == 17 && minute >= 0 && minute <= 59) return 13;
        else if (hour == 18 && minute >= 0 && minute <= 29) return 8;
        else return 0;
};


export const calculateToll = (dates: Date[], vehicle: Vehicle): number => {
const sortedDates = [...dates].sort((a, b) => a.getTime() - b.getTime());
console.log(vehicle)
  let total = 0;
  let i = 0;

while (i < sortedDates.length) {
    const windowStart = sortedDates[i];
    let maxFee = calculateSingleToll(windowStart, vehicle);
    let j = i + 1;

    while (j < sortedDates.length) {
      const diffMs = sortedDates[j].getTime() - windowStart.getTime();
      if (diffMs <= 60 * 60 * 1000) {
        const fee = calculateSingleToll(sortedDates[j], vehicle);
        if (fee > maxFee) maxFee = fee;
        j++;
      } else {
        break;
      }
    }

    total += maxFee;

    i = j;
  }

  return total;
};
