export function isLetterboxedShortArtwork(
  src: string | null | undefined,
  shortThumbnails: Array<string | null | undefined>,
) {
  if (!src) return false;
  return shortThumbnails.includes(src);
}
