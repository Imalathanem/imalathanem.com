import type { ImageMetadata } from "astro";
import metal from "../assets/foto/metal.jpg";
import mobilya from "../assets/foto/mobilya.jpg";
import tekstil from "../assets/foto/tekstil.jpg";
import tezgah from "../assets/foto/tezgah.jpg";

export function unsplash(photoId: string, width: number): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

/** Sektör sayfalarının fotoğrafları (Unsplash lisansı). Anahtar: içerik dosyasının adı. */
export const SECTOR_PHOTOS: Record<string, { src: ImageMetadata; alt: string; position: string }> = {
  "mermer-granit": { src: tezgah, alt: "Mermer tezgâhlı mutfak", position: "object-[50%_70%]" },
  "metal-cnc": { src: metal, alt: "Abkant preste sac büken operatör", position: "object-center" },
  mobilya: { src: mobilya, alt: "Ahşap parçayı ölçen marangoz", position: "object-center" },
  "fason-tekstil": { src: tekstil, alt: "Dikiş makinesinde çalışan usta", position: "object-left" },
};
