import { test } from "node:test";
import assert from "node:assert/strict";
import { pieceWeightKg } from "./weight.ts";
import { calculateCountertop, type CountertopInput } from "./countertop.ts";
import { calculateStairs, type StairsInput } from "./stairs.ts";
import { calculateQuote } from "./quote.ts";
import { calculateWithholding } from "./withholding.ts";
import { calculatePieceRate } from "./piecerate.ts";
import { addWorkDays, countWorkDays } from "./deadline.ts";

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} ≉ ${expected}`);

test("sac: 1000×2000×2 mm çelik ≈ 31,4 kg", () => {
  close(pieceWeightKg({ kind: "sac", width: 1000, length: 2000, thickness: 2 }, "celik"), 31.4);
});

test("boru: Ø60,3×2 mm, 6 m çelik ≈ 17,25 kg", () => {
  close(
    pieceWeightKg({ kind: "boru", outerDiameter: 60.3, wall: 2, length: 6000 }, "celik"),
    17.25,
  );
});

test("kutu profil: 40×40×2 mm, 6 m çelik ≈ 14,32 kg", () => {
  close(
    pieceWeightKg({ kind: "kutu", sideA: 40, sideB: 40, wall: 2, length: 6000 }, "celik"),
    14.32,
  );
});

test("lama ve mil: alüminyum ve çelik", () => {
  close(pieceWeightKg({ kind: "lama", width: 40, thickness: 5, length: 1000 }, "aluminyum"), 0.54);
  close(pieceWeightKg({ kind: "mil", diameter: 20, length: 1000 }, "celik"), 2.466);
});

test("ağırlık: geçersiz ölçüler reddedilir", () => {
  assert.throws(() => pieceWeightKg({ kind: "sac", width: 0, length: 1, thickness: 1 }, "celik"));
  assert.throws(() =>
    pieceWeightKg({ kind: "boru", outerDiameter: 20, wall: 10, length: 1000 }, "celik"),
  );
  assert.throws(() =>
    pieceWeightKg({ kind: "kutu", sideA: 40, sideB: 20, wall: 10, length: 1000 }, "celik"),
  );
});

const countertop: CountertopInput = {
  shape: "duz", arm1: 0, arm2: 0,
  length: 320, depth: 60, backsplashHeight: 10, frontHeight: 4,
  quantity: 1, scrapPercent: 15, pricePerM2: 5000,
};

test("tezgâh: 320×60 cm, süpürgelik, ön alın ve %15 fire → 2,72 m²", () => {
  const r = calculateCountertop(countertop);
  close(r.top, 1.92, 1e-9);
  close(r.backsplash, 0.32, 1e-9);
  close(r.front, 0.128, 1e-9);
  close(r.net, 2.368, 1e-9);
  close(r.gross, 2.7232, 1e-9);
  close(r.stoneCost, 13_616);
});

test("tezgâh: adet çarpılır, isteğe bağlı alanlar 0 olabilir", () => {
  const r = calculateCountertop({
    ...countertop, quantity: 2, backsplashHeight: 0, frontHeight: 0, scrapPercent: 0, pricePerM2: 0,
  });
  close(r.gross, 3.84, 1e-9);
  assert.equal(r.stoneCost, 0);
});

test("tezgâh: geçersiz girdiler reddedilir", () => {
  assert.throws(() => calculateCountertop({ ...countertop, length: 0 }));
  assert.throws(() => calculateCountertop({ ...countertop, depth: NaN }));
  assert.throws(() => calculateCountertop({ ...countertop, quantity: 1.5 }));
  assert.throws(() => calculateCountertop({ ...countertop, scrapPercent: -1 }));
});

test("tezgâh: L ve U'da köşe bir kez sayılır, ön alın iç kenardan gider", () => {
  const l = calculateCountertop({ ...countertop, shape: "l", arm1: 200 });
  close(l.top, 2.76, 1e-9);
  close(l.backsplash, 0.52, 1e-9);
  close(l.front, 0.16, 1e-9);
  close(l.gross, 3.956, 1e-9);
  const u = calculateCountertop({ ...countertop, shape: "u", arm1: 200, arm2: 200 });
  close(u.top, 3.6, 1e-9);
  close(u.front, 0.192, 1e-9);
  close(u.net, 4.512, 1e-9);
  close(u.gross, 5.1888, 1e-9);
});

test("tezgâh: düzde kol yok sayılır, imkânsız L ve U reddedilir", () => {
  close(calculateCountertop({ ...countertop, arm1: 200, arm2: NaN }).top, 1.92, 1e-9);
  assert.throws(() => calculateCountertop({ ...countertop, shape: "l", arm1: 60 }), /Yan kol/);
  assert.throws(() => calculateCountertop({ ...countertop, shape: "u", arm1: 200, arm2: 0 }), /Yan kol/);
  assert.throws(() => calculateCountertop({ ...countertop, shape: "u", length: 120, arm1: 200, arm2: 200 }), /Ana duvar/);
});

const stairs: StairsInput = {
  treadCount: 10, riserCount: 10, width: 118, treadDepth: 33, riserHeight: 17,
  landingLength: 0, landingWidth: 0, scrapPercent: 15, pricePerM2: 0,
};

test("merdiven: 10 basamak ve 10 rıht → net 5,90 m², fireyle 6,785 m²", () => {
  const r = calculateStairs(stairs);
  close(r.treads, 3.894, 1e-9);
  close(r.risers, 2.006, 1e-9);
  close(r.net, 5.9, 1e-9);
  close(r.gross, 6.785, 1e-9);
  close(calculateStairs({ ...stairs, landingLength: 240, landingWidth: 120 }).landing, 2.88, 1e-9);
});

test("merdiven: rıhtsız olur, eksik ölçüler reddedilir", () => {
  assert.equal(calculateStairs({ ...stairs, riserCount: 0, riserHeight: 0 }).risers, 0);
  assert.throws(() => calculateStairs({ ...stairs, treadCount: 0 }));
  assert.throws(() => calculateStairs({ ...stairs, riserHeight: 0 }), /Rıht yüksekliğini/);
  assert.throws(() => calculateStairs({ ...stairs, landingLength: 240 }), /Sahanlığın/);
  assert.throws(() => calculateStairs({ ...stairs, width: NaN }));
});

test("teklif: fire, işçilik, makine ve kâr payı", () => {
  const r = calculateQuote({
    quantity: 10,
    materialCost: 1000,
    scrapPercent: 10,
    laborHours: 5,
    laborRate: 200,
    machineHours: 2,
    machineRate: 300,
    otherCost: 100,
    markupPercent: 25,
    vatPercent: 20,
  });
  close(r.material, 1100);
  close(r.totalCost, 2800);
  close(r.unitCost, 280);
  close(r.priceExVat, 3500);
  close(r.unitPriceExVat, 350);
  close(r.vat, 700);
  close(r.priceIncVat, 4200);
  close(r.marginPercent, 20);
});

test("teklif: adet sıfır veya negatif tutar reddedilir", () => {
  const base = {
    quantity: 1, materialCost: 0, scrapPercent: 0, laborHours: 0, laborRate: 0,
    machineHours: 0, machineRate: 0, otherCost: 0, markupPercent: 0, vatPercent: 20,
  };
  assert.throws(() => calculateQuote({ ...base, quantity: 0 }));
  assert.throws(() => calculateQuote({ ...base, materialCost: -1 }));
});

test("tevkifat: 100.000 TL + %20 KDV, 7/10", () => {
  const r = calculateWithholding({ amount: 100_000, includesVat: false, vatPercent: 20, tenths: 7 });
  close(r.vat, 20_000);
  close(r.withheld, 14_000);
  close(r.sellerVat, 6_000);
  close(r.payable, 106_000);
  close(r.totalIncVat, 120_000);
  assert.equal(r.belowLimit, false);
});

test("tevkifat: KDV dahil tutardan matrah bulunur", () => {
  const r = calculateWithholding({ amount: 120_000, includesVat: true, vatPercent: 20, tenths: 4 });
  close(r.base, 100_000);
  close(r.withheld, 8_000);
  close(r.payable, 112_000);
});

test("tevkifat: KDV dahil 12.000 TL ve altında uygulanmaz", () => {
  const r = calculateWithholding({ amount: 10_000, includesVat: false, vatPercent: 20, tenths: 7 });
  assert.equal(r.belowLimit, true);
  assert.equal(r.withheld, 0);
  close(r.payable, 12_000);
});

test("tevkifat: geçersiz oran reddedilir", () => {
  assert.throws(() => calculateWithholding({ amount: 1, includesVat: false, vatPercent: 20, tenths: 0 }));
  assert.throws(() => calculateWithholding({ amount: 1, includesVat: false, vatPercent: 20, tenths: 11 }));
});

const pieceInput = {
  minutesPerPiece: 3,
  hourlyCost: 300,
  efficiencyPercent: 80,
  materialPerPiece: 2,
  markupPercent: 20,
  shiftHours: 8,
  offeredPrice: 0,
};

test("parça başı: 3 dk, %80 verim, 300 TL/saat → maliyet 20,75, fiyat 24,90", () => {
  const r = calculatePieceRate(pieceInput);
  close(r.effectiveMinutes, 3.75);
  close(r.piecesPerHour, 16);
  close(r.piecesPerShift, 128);
  close(r.labor, 18.75);
  close(r.unitCost, 20.75);
  close(r.unitPrice, 24.9);
  assert.equal(r.offeredHourlyEarning, null);
});

test("parça başı: müşteri 18 TL öneriyorsa saatte 256 TL kalır, parça başı 2,75 TL zarar", () => {
  const r = calculatePieceRate({ ...pieceInput, offeredPrice: 18 });
  close(r.offeredHourlyEarning!, 256);
  close(r.offeredProfitPerPiece!, -2.75);
});

test("parça başı: geçersiz girdiler reddedilir", () => {
  assert.throws(() => calculatePieceRate({ ...pieceInput, minutesPerPiece: 0 }));
  assert.throws(() => calculatePieceRate({ ...pieceInput, efficiencyPercent: 0 }));
  assert.throws(() => calculatePieceRate({ ...pieceInput, efficiencyPercent: 101 }));
  assert.throws(() => calculatePieceRate({ ...pieceInput, hourlyCost: -1 }));
  assert.throws(() => calculatePieceRate({ ...pieceInput, shiftHours: 25 }));
});

const fiveDay = { workSaturday: false };
const sixDay = { workSaturday: true };

test("termin: pazartesi başlayan 5 iş günü, cumartesi tatilse ertesi pazartesi biter", () => {
  assert.equal(addWorkDays("2026-12-14", 5, fiveDay), "2026-12-21");
});

test("termin: cumartesi çalışılıyorsa aynı iş cumartesi biter", () => {
  assert.equal(addWorkDays("2026-12-14", 5, sixDay), "2026-12-19");
});

test("termin: 23 Nisan sayılmaz", () => {
  assert.equal(addWorkDays("2026-04-20", 4, fiveDay), "2026-04-27");
});

test("termin: Kurban Bayramı 2026 (27–30 Mayıs) atlanır, arife çalışılan gün sayılır", () => {
  assert.equal(addWorkDays("2026-05-25", 2, fiveDay), "2026-06-01");
  assert.equal(countWorkDays("2026-05-25", "2026-06-01", fiveDay), 2);
});

test("termin: 2027 Kurban Bayramı son günü 19 Mayıs ile çakışsa da çift sayılmaz", () => {
  assert.equal(countWorkDays("2027-05-14", "2027-05-21", fiveDay), 2);
});

test("termin: ek tatil günü atlanır", () => {
  assert.equal(addWorkDays("2026-12-14", 1, { workSaturday: false, extraHolidays: ["2026-12-15"] }), "2026-12-16");
});

test("termin: tatil listesi dışındaki yıla taşan hesap yanlış sonuç vermek yerine hata verir", () => {
  assert.throws(() => addWorkDays("2028-12-20", 10, fiveDay), /2029/);
});

test("termin: geçersiz tarih ve aralıklar reddedilir", () => {
  assert.throws(() => addWorkDays("2026-02-30", 3, fiveDay));
  assert.throws(() => addWorkDays("2026-12-14", 0, fiveDay));
  assert.throws(() => countWorkDays("2026-12-20", "2026-12-14", fiveDay));
});
