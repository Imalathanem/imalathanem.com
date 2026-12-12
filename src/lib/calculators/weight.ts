// Metal ağırlık hesabı. Ölçüler mm, yoğunluk g/cm³, sonuç kg.
// Profillerde köşe radyüsü yok sayılır; üretici tablolarından biraz yüksek çıkar.

export const MATERIALS = {
  celik: { label: "Çelik (siyah / DKP / galvaniz)", density: 7.85 },
  paslanmaz: { label: "Paslanmaz çelik (304)", density: 7.93 },
  aluminyum: { label: "Alüminyum", density: 2.7 },
  bakir: { label: "Bakır", density: 8.96 },
  pirinc: { label: "Pirinç", density: 8.5 },
} as const;

export type MaterialKey = keyof typeof MATERIALS;

export type Shape =
  | { kind: "sac"; width: number; length: number; thickness: number }
  | { kind: "boru"; outerDiameter: number; wall: number; length: number }
  | { kind: "kutu"; sideA: number; sideB: number; wall: number; length: number }
  | { kind: "lama"; width: number; thickness: number; length: number }
  | { kind: "mil"; diameter: number; length: number };

export type ShapeKind = Shape["kind"];

/** Kesit alanı (mm²) × boy (mm) = hacim (mm³). Geçersiz ölçüde hata atar. */
export function shapeVolume(shape: Shape): number {
  const values = Object.values(shape).filter((v): v is number => typeof v === "number");
  if (values.some((v) => !Number.isFinite(v) || v <= 0)) {
    throw new RangeError("Ölçüler sıfırdan büyük olmalı.");
  }

  switch (shape.kind) {
    case "sac":
      return shape.width * shape.length * shape.thickness;
    case "lama":
      return shape.width * shape.thickness * shape.length;
    case "mil":
      return (Math.PI / 4) * shape.diameter ** 2 * shape.length;
    case "boru": {
      if (shape.wall * 2 >= shape.outerDiameter) {
        throw new RangeError("Et kalınlığı dış çapın yarısından küçük olmalı.");
      }
      const inner = shape.outerDiameter - 2 * shape.wall;
      return (Math.PI / 4) * (shape.outerDiameter ** 2 - inner ** 2) * shape.length;
    }
    case "kutu": {
      if (shape.wall * 2 >= Math.min(shape.sideA, shape.sideB)) {
        throw new RangeError("Et kalınlığı kısa kenarın yarısından küçük olmalı.");
      }
      const innerA = shape.sideA - 2 * shape.wall;
      const innerB = shape.sideB - 2 * shape.wall;
      return (shape.sideA * shape.sideB - innerA * innerB) * shape.length;
    }
  }
}

/** Tek parçanın ağırlığı (kg). */
export function pieceWeightKg(shape: Shape, material: MaterialKey): number {
  // mm³ → cm³ (÷1000), g → kg (÷1000)
  return (shapeVolume(shape) * MATERIALS[material].density) / 1_000_000;
}
