import type { PublicationStatus } from "@/types/content";

type Publishable = {
  status: PublicationStatus;
  order?: number;
};

export function sortByOrder<T extends Publishable>(items: T[]): T[] {
  return [...items].sort((left, right) => {
    const leftOrder = left.order ?? Number.MAX_SAFE_INTEGER;
    const rightOrder = right.order ?? Number.MAX_SAFE_INTEGER;

    return leftOrder - rightOrder;
  });
}

export function getPublishedItems<T extends Publishable>(items: T[]): T[] {
  return sortByOrder(items.filter((item) => item.status === "published"));
}

export function hasPublishedItems<T extends Publishable>(items: T[]): boolean {
  return items.some((item) => item.status === "published");
}
