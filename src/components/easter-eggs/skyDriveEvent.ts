export const SKYDRIVE_SECRET_WORD = "skydrive";
export const SKYDRIVE_OPEN_EVENT = "webild:open-skydrive";

export function triggerSkyDriveEasterEgg() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(SKYDRIVE_OPEN_EVENT));
  }
}
