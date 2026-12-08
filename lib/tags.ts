// lib/tags.ts
// Tags are stored as plain words or as "key:value" (e.g. "tag:Case Study", "country:Spain").
// These helpers turn them into labels people can read.

export function tagLabel(tag: string): string {
  const i = tag.indexOf(":");
  return i > 0 ? tag.slice(i + 1).trim() : tag.trim();
}

export function tagValue(tags: string[] | null | undefined, key: string): string | undefined {
  const hit = (tags ?? []).find((t) => t.toLowerCase().startsWith(`${key.toLowerCase()}:`));
  return hit ? tagLabel(hit) : undefined;
}

export function displayTags(tags: string[] | null | undefined): string[] {
  return (tags ?? []).map(tagLabel).filter(Boolean);
}
