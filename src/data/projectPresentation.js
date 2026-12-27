// Keep the original API fields intact for editing and the Engineering response view.
function technologyLabel(value) {
  return value.trim()
    .replace(/^java\s*script$/i, "JavaScript")
    .replace(/^github$/i, "GitHub")
    .replace(/\s*\|\s*/g, " | ");
}

export function projectCopy(description) {
  // Some saved descriptions lost the line breaks after headings and sentences.
  const text = String(description ?? "").trim().replace(/([a-z0-9)]\.)(?=[A-Z][a-z]+\s)/g, "$1 ");
  const heading = text.match(/^([^.!?\n]{1,50}\b(?:Application|Platform|Website|System))(?=(?:A|An|The) )/);
  const body = text.slice(heading?.[0].length ?? 0);
  const label = body.match(/(?:^|\s|(?<=\.))key highlights\s*:\s*/i);
  const overview = label ? body.slice(0, label.index) : body;
  const details = label ? body.slice(label.index + label[0].length) : "";
  const paragraphs = overview.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const highlights = details.split(/\r?\n|(?<=[.!?])\s+(?=[A-Z])/)
    .map(line => line.trim().replace(/^[-•*]\s+/, ""))
    .filter(Boolean);
  const summary = paragraphs[0]?.split(/(?<=[.!?])\s+/, 1)[0] || highlights[0];
  return { heading: heading?.[0], paragraphs, highlights, summary };
}

export function presentProject(item) {
  const labels = item.categories.filter(tag => typeof tag === "string").map(technologyLabel);
  const tags = [...new Set(labels.filter(Boolean))];
  return { ...item, tags, ...projectCopy(item.desc) };
}

export function cardTags(tags, filter) {
  // Surface the frameworks and databases before common tools in the compact preview.
  const priority = tag => {
    if (tag === filter) return 0;
    return /^(?:html \| css|javascript|github|deploy)$/i.test(tag) ? 2 : 1;
  };
  const sorted = [...tags].sort((a, b) => priority(a) - priority(b));
  return { visible: sorted.slice(0, 3), remaining: sorted.slice(3) };
}
