export const cleanText = (text) => {
  if (!text) return "";

  return text
    .replace(/\s+/g, " ")
    .replace(/\n/g, " ")
    .trim();
};

export const cleanTags = (tags) => {
  return tags
    .map((tag) => cleanText(tag))
    .filter((tag) => tag.length > 0);
};