// Termin (iş günü) hesabı. Tarihler "YYYY-MM-DD" metni olarak taşınır; saat dilimi kayması olmasın diye
// hesap UTC üzerinden yapılır.
//
// Kurallar:
// - Başlangıç günü sayılmaz: iş emri gün içinde verilir, sayım ertesi günden başlar.
// - Yarım gün tatiller (28 Ekim ve bayram arifeleri 13:00'te başlar) çalışılan gün sayılır.
// - Yönetimin ayrıca ilan ettiği idari izin / köprü günleri yoktur; atölyeniz çalışmıyorsa tatil ekleyin.

/** Tatil listesinin kapsadığı yıllar. Dışındaki tarihlerde hesap yapılmaz. */
export const HOLIDAY_YEARS = [2026, 2027, 2028] as const;
export const HOLIDAYS_CHECKED = "Aralık 2026";

/** Her yıl aynı gün olan resmî tatiller (2429 sayılı Kanun). 28 Ekim yarım gündür, bu yüzden yok. */
const FIXED_HOLIDAYS = ["01-01", "04-23", "05-01", "05-19", "07-15", "08-30", "10-29"];

/** Dini bayram günleri: Diyanet takvimi. Tam gün tatil olan günler. */
const RELIGIOUS_HOLIDAYS: Record<number, string[]> = {
  2026: ["2026-03-20", "2026-03-21", "2026-03-22", "2026-05-27", "2026-05-28", "2026-05-29", "2026-05-30"],
  2027: ["2027-03-09", "2027-03-10", "2027-03-11", "2027-05-16", "2027-05-17", "2027-05-18", "2027-05-19"],
  2028: ["2028-02-26", "2028-02-27", "2028-02-28", "2028-05-05", "2028-05-06", "2028-05-07", "2028-05-08"],
};

export function holidaysForYear(year: number): Set<string> {
  const religious = RELIGIOUS_HOLIDAYS[year];
  if (!religious) throw new RangeError(`${year} yılı için tatil listesi yok.`);
  return new Set([...FIXED_HOLIDAYS.map((md) => `${year}-${md}`), ...religious]);
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function parseDate(text: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) throw new RangeError("Tarih geçersiz.");
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) throw new RangeError("Tarih geçersiz.");
  return date;
}

export const formatDate = (date: Date) => date.toISOString().slice(0, 10);

export interface WorkCalendar {
  /** Haftada 5 ya da 6 gün çalışılır; pazar her zaman tatildir. 5 ise cumartesi de tatildir. */
  workSaturday: boolean;
  /** Kullanıcının eklediği ek tatil günleri (YYYY-MM-DD). */
  extraHolidays?: string[];
}

function isWorkDay(date: Date, calendar: WorkCalendar, extra: Set<string>): boolean {
  const weekday = date.getUTCDay();
  if (weekday === 0) return false;
  if (weekday === 6 && !calendar.workSaturday) return false;
  const text = formatDate(date);
  return !holidaysForYear(date.getUTCFullYear()).has(text) && !extra.has(text);
}

function extraSet(calendar: WorkCalendar): Set<string> {
  const extra = calendar.extraHolidays ?? [];
  extra.forEach(parseDate);
  return new Set(extra);
}

/** Başlangıç gününden sonra `workDays` iş günü ilerler ve teslim tarihini verir. */
export function addWorkDays(start: string, workDays: number, calendar: WorkCalendar): string {
  if (!Number.isInteger(workDays) || workDays < 1 || workDays > 366) {
    throw new RangeError("İş günü 1 ile 366 arasında tam sayı olmalı.");
  }
  const extra = extraSet(calendar);
  let date = parseDate(start);
  let remaining = workDays;
  while (remaining > 0) {
    date = new Date(date.getTime() + DAY_MS);
    if (isWorkDay(date, calendar, extra)) remaining -= 1;
  }
  return formatDate(date);
}

/** `from` gününden sonra, `to` günü dahil iş günü sayısı. */
export function countWorkDays(from: string, to: string, calendar: WorkCalendar): number {
  const start = parseDate(from);
  const end = parseDate(to);
  if (end < start) throw new RangeError("Bitiş tarihi başlangıçtan önce olamaz.");
  if ((end.getTime() - start.getTime()) / DAY_MS > 731) throw new RangeError("En fazla 2 yıllık aralık hesaplanır.");
  const extra = extraSet(calendar);
  let count = 0;
  for (let t = start.getTime() + DAY_MS; t <= end.getTime(); t += DAY_MS) {
    if (isWorkDay(new Date(t), calendar, extra)) count += 1;
  }
  return count;
}
