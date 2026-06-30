export function toTitleCase(str) {
  if (!str) return "";
  return str.toLowerCase().split(' ').map(function(word) {
    if (word === "and" || word === "of" || word === "the" || word === "in" || word === "for") return word;
    return (word.charAt(0).toUpperCase() + word.slice(1));
  }).join(' ').replace(/^./, (c) => c.toUpperCase());
}
