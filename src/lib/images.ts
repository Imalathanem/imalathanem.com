export function unsplash(photoId: string, width: number): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;
}

export const PHOTOS = {
  hero: "photo-1504328345606-18bbc8c9d7d1",
  stock: "photo-1553413077-190dd305871c",
  production: "photo-1565043666747-69f6646db940",
  gallery1: "photo-1581091226825-a6a2a5aee158",
  gallery2: "photo-1581092918056-0c4c3acd3789",
  gallery3: "photo-1581092160562-40aa08e78837",
} as const;
