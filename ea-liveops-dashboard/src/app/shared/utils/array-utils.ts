export function groupBy<T>(items: T[], key: keyof T | ((item: T) => string)): Record<string, T[]> {
  return items.reduce((groups: Record<string, T[]>, item) => {
    const groupKey = typeof key === 'function' ? key(item) : String(item[key]);
    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(item);
    return groups;
  }, {});
}

export function sortBy<T>(items: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] {
  return [...items].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    if (aVal === bVal) return 0;
    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;

    let comparison: number;
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      comparison = aVal.localeCompare(bVal);
    } else {
      comparison = aVal < bVal ? -1 : 1;
    }

    return direction === 'desc' ? -comparison : comparison;
  });
}

export function unique<T>(items: T[], key?: keyof T): T[] {
  if (!key) {
    return [...new Set(items)];
  }
  const seen = new Set<any>();
  return items.filter(item => {
    const val = item[key];
    if (seen.has(val)) return false;
    seen.add(val);
    return true;
  });
}

export function chunk<T>(items: T[], size: number): T[][] {
  if (size <= 0) return [];
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }
  return result;
}

export function flatten<T>(items: T[][]): T[] {
  return items.reduce((flat, arr) => [...flat, ...arr], []);
}

export function intersection<T>(a: T[], b: T[]): T[] {
  const setB = new Set(b);
  return a.filter(item => setB.has(item));
}

export function difference<T>(a: T[], b: T[]): T[] {
  const setB = new Set(b);
  return a.filter(item => !setB.has(item));
}

export function partition<T>(items: T[], predicate: (item: T) => boolean): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  items.forEach(item => {
    (predicate(item) ? pass : fail).push(item);
  });
  return [pass, fail];
}

export function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map(item => item[key]);
}

export function indexBy<T>(items: T[], key: keyof T): Record<string, T> {
  return items.reduce((indexed: Record<string, T>, item) => {
    indexed[String(item[key])] = item;
    return indexed;
  }, {});
}

export function countBy<T>(items: T[], key: keyof T | ((item: T) => string)): Record<string, number> {
  return items.reduce((counts: Record<string, number>, item) => {
    const groupKey = typeof key === 'function' ? key(item) : String(item[key]);
    counts[groupKey] = (counts[groupKey] || 0) + 1;
    return counts;
  }, {});
}

export function paginate<T>(items: T[], page: number, pageSize: number): { data: T[]; total: number; totalPages: number; page: number } {
  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);
  return { data, total, totalPages, page };
}
