export type RevealMargin = "-30px" | "-80px";

export function getRevealMargin(viewportWidth: number): RevealMargin {
  return viewportWidth < 768 ? "-30px" : "-80px";
}
