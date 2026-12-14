export function supportsBeachside(id: string) {
  return ["static", "web", "api", "game", "art"].includes(id);
}

export function withBeachside(prompt: string, guide: string) {
  return `# Execution environment\n\n${guide}\n\n# Project instructions\n\n${prompt}`;
}
