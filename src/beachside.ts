export function supportsBeachside(id: string) {
  return ["static", "web", "api", "game", "art", "cli"].includes(id);
}

export function withBeachside(prompt: string, guide: string) {
  return `# Build in a sandbox\n\n${guide}\n\n# Project instructions\n\n${prompt}`;
}

export function bindSandboxHelp(button: HTMLButtonElement | null) {
  if (!button) return;
  const tip = button.nextElementSibling as HTMLElement;
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const show = () => { tip.hidden = false; };
  const hide = () => { tip.hidden = true; };
  button.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") show(); }, options);
  button.parentElement!.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") hide(); }, options);
  button.addEventListener("focus", show, options);
  button.addEventListener("click", show, options);
  button.addEventListener("blur", hide, options);
  document.addEventListener("pointerdown", e => { if (e.target !== button) hide(); }, options);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !tip.hidden) {
      e.stopPropagation();
      hide();
    }
  }, options);
  return () => controller.abort();
}
