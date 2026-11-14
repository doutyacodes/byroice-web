/**
 * Column classes for the sector pages' card grids, chosen from the number of
 * cards so the rows come out even instead of leaving one card on its own.
 * `list` goes on the <ul>/<ol>, `item(index)` on each <li>.
 */
export interface CardGrid {
  list: string;
  item: (index: number) => string;
}

/** Cards with a few paragraphs each, e.g. focus areas or feature sections. */
export function cardGrid(count: number): CardGrid {
  if (count === 3) {
    return { list: "xl:grid-cols-3", item: () => "" };
  }
  if (count === 5) {
    // Two per row on tablets (last card full width); three over two on desktop.
    return {
      list: "md:grid-cols-2 xl:grid-cols-6",
      item: (index) =>
        index < 3
          ? "xl:col-span-2"
          : index === 4
            ? "md:col-span-2 xl:col-span-3"
            : "xl:col-span-3",
    };
  }
  return {
    list: "md:grid-cols-2",
    item: (index) =>
      count % 2 === 1 && index === count - 1 ? "md:col-span-2" : "",
  };
}

/** The numbered capability cards, which are short enough to sit 3 or 4 across. */
export function capabilityGrid(count: number): CardGrid {
  if (count % 4 === 0) {
    return { list: "md:grid-cols-2 2xl:grid-cols-4", item: () => "" };
  }
  if (count % 3 === 0) {
    return {
      list: "md:grid-cols-2 xl:grid-cols-3",
      item: (index) =>
        count % 2 === 1 && index === count - 1 ? "md:col-span-2 xl:col-span-1" : "",
    };
  }
  return {
    list: "md:grid-cols-2",
    item: (index) =>
      count % 2 === 1 && index === count - 1 ? "md:col-span-2" : "",
  };
}
