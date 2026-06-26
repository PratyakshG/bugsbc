export function truncate(value: string, length = 100) {
  if (value.length <= length) return value;

  return `${value.slice(0, length)}...`;
}
