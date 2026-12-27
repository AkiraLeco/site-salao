// Rola até uma parte da página, sem animação para quem pediu menos movimento.
export function irPara(id: string) {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const parte = document.getElementById(id);
  parte?.scrollIntoView({ behavior: calmo ? "auto" : "smooth" });
  parte?.querySelector<HTMLElement>("h2[tabindex]")?.focus({ preventScroll: true });
}
