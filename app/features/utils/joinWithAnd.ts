export const joinWithAnd = (items: string[]): string =>
  items.length === 0
    ? ""
    : items.length === 1
    ? items[0]
    : items.length === 2
    ? `${items[0]} and ${items[1]}`
    : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
