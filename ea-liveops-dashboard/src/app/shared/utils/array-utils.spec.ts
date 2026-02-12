import {
  groupBy,
  sortBy,
  unique,
  chunk,
  flatten,
  intersection,
  difference,
  partition,
  pluck,
  indexBy,
  countBy,
  paginate
} from './array-utils';

describe('array-utils', () => {

  interface Item {
    id: number;
    name: string;
    category: string;
    value: number | null;
  }

  const items: Item[] = [
    { id: 1, name: 'Alpha', category: 'a', value: 10 },
    { id: 2, name: 'Beta', category: 'b', value: 20 },
    { id: 3, name: 'Gamma', category: 'a', value: 30 },
    { id: 4, name: 'Delta', category: 'b', value: null },
    { id: 5, name: 'Epsilon', category: 'c', value: 50 }
  ];

  describe('groupBy', () => {
    it('should group by string key', () => {
      const result = groupBy(items, 'category');
      expect(Object.keys(result).length).toBe(3);
      expect(result['a'].length).toBe(2);
      expect(result['b'].length).toBe(2);
      expect(result['c'].length).toBe(1);
    });

    it('should group by function key', () => {
      const result = groupBy(items, item => item.value !== null && item.value > 20 ? 'high' : 'low');
      expect(result['high'].length).toBe(2);
      expect(result['low'].length).toBe(3);
    });

    it('should return empty object for empty array', () => {
      expect(groupBy([], 'id' as any)).toEqual({});
    });
  });

  describe('sortBy', () => {
    it('should sort ascending by default', () => {
      const result = sortBy(items, 'name');
      expect(result[0].name).toBe('Alpha');
      expect(result[result.length - 1].name).toBe('Gamma');
    });

    it('should sort descending', () => {
      const result = sortBy(items, 'name', 'desc');
      expect(result[0].name).toBe('Gamma');
      expect(result[result.length - 1].name).toBe('Alpha');
    });

    it('should not mutate the original array', () => {
      const original = [...items];
      sortBy(items, 'name', 'desc');
      expect(items[0].name).toBe(original[0].name);
    });

    it('should push null/undefined values to the end', () => {
      const result = sortBy(items, 'value');
      expect(result[result.length - 1].value).toBeNull();
    });

    it('should handle empty array', () => {
      expect(sortBy([], 'id' as any)).toEqual([]);
    });

    it('should handle single-element array', () => {
      const result = sortBy([items[0]], 'name');
      expect(result.length).toBe(1);
    });
  });

  describe('unique', () => {
    it('should return unique primitives', () => {
      expect(unique([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });

    it('should return unique by key', () => {
      const result = unique(items, 'category');
      expect(result.length).toBe(3);
    });

    it('should handle empty array', () => {
      expect(unique([])).toEqual([]);
    });

    it('should handle single-element array', () => {
      expect(unique([42])).toEqual([42]);
    });
  });

  describe('chunk', () => {
    it('should split into chunks of specified size', () => {
      const result = chunk([1, 2, 3, 4, 5], 2);
      expect(result).toEqual([[1, 2], [3, 4], [5]]);
    });

    it('should return single chunk when size > array length', () => {
      const result = chunk([1, 2], 10);
      expect(result).toEqual([[1, 2]]);
    });

    it('should return empty for size <= 0', () => {
      expect(chunk([1, 2, 3], 0)).toEqual([]);
      expect(chunk([1, 2, 3], -1)).toEqual([]);
    });

    it('should handle empty array', () => {
      expect(chunk([], 3)).toEqual([]);
    });
  });

  describe('flatten', () => {
    it('should flatten nested arrays', () => {
      expect(flatten([[1, 2], [3, 4], [5]])).toEqual([1, 2, 3, 4, 5]);
    });

    it('should handle empty outer array', () => {
      expect(flatten([])).toEqual([]);
    });

    it('should handle empty inner arrays', () => {
      expect(flatten([[], [1], []])).toEqual([1]);
    });
  });

  describe('intersection', () => {
    it('should return common elements', () => {
      expect(intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    });

    it('should return empty for no overlap', () => {
      expect(intersection([1, 2], [3, 4])).toEqual([]);
    });

    it('should handle empty arrays', () => {
      expect(intersection([], [1, 2])).toEqual([]);
      expect(intersection([1, 2], [])).toEqual([]);
    });
  });

  describe('difference', () => {
    it('should return elements in a but not b', () => {
      expect(difference([1, 2, 3, 4], [2, 4])).toEqual([1, 3]);
    });

    it('should return all elements when b is empty', () => {
      expect(difference([1, 2, 3], [])).toEqual([1, 2, 3]);
    });

    it('should return empty when a is empty', () => {
      expect(difference([], [1, 2])).toEqual([]);
    });

    it('should return empty when sets are identical', () => {
      expect(difference([1, 2], [1, 2])).toEqual([]);
    });
  });

  describe('partition', () => {
    it('should split based on predicate', () => {
      const [evens, odds] = partition([1, 2, 3, 4, 5], n => n % 2 === 0);
      expect(evens).toEqual([2, 4]);
      expect(odds).toEqual([1, 3, 5]);
    });

    it('should return empty pass when nothing matches', () => {
      const [pass, fail] = partition([1, 3, 5], n => n % 2 === 0);
      expect(pass).toEqual([]);
      expect(fail).toEqual([1, 3, 5]);
    });

    it('should handle empty array', () => {
      const [pass, fail] = partition([], () => true);
      expect(pass).toEqual([]);
      expect(fail).toEqual([]);
    });
  });

  describe('pluck', () => {
    it('should extract a property from each item', () => {
      expect(pluck(items, 'name')).toEqual(['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon']);
    });

    it('should handle empty array', () => {
      expect(pluck([], 'id' as any)).toEqual([]);
    });
  });

  describe('indexBy', () => {
    it('should index items by a key', () => {
      const result = indexBy(items, 'id');
      expect(result['1'].name).toBe('Alpha');
      expect(result['3'].name).toBe('Gamma');
    });

    it('should overwrite duplicates with last value', () => {
      const duped = [{ k: 'a', v: 1 }, { k: 'a', v: 2 }];
      const result = indexBy(duped, 'k');
      expect(result['a'].v).toBe(2);
    });

    it('should handle empty array', () => {
      expect(indexBy([], 'id' as any)).toEqual({});
    });
  });

  describe('countBy', () => {
    it('should count by string key', () => {
      const result = countBy(items, 'category');
      expect(result['a']).toBe(2);
      expect(result['b']).toBe(2);
      expect(result['c']).toBe(1);
    });

    it('should count by function key', () => {
      const result = countBy([1, 2, 3, 4, 5], n => n % 2 === 0 ? 'even' : 'odd');
      expect(result['even']).toBe(2);
      expect(result['odd']).toBe(3);
    });

    it('should return empty object for empty array', () => {
      expect(countBy([], 'id' as any)).toEqual({});
    });
  });

  describe('paginate', () => {
    const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    it('should return first page', () => {
      const result = paginate(data, 1, 3);
      expect(result.data).toEqual([1, 2, 3]);
      expect(result.total).toBe(10);
      expect(result.totalPages).toBe(4);
      expect(result.page).toBe(1);
    });

    it('should return last page with remainder', () => {
      const result = paginate(data, 4, 3);
      expect(result.data).toEqual([10]);
    });

    it('should return empty data for page beyond last', () => {
      const result = paginate(data, 100, 3);
      expect(result.data).toEqual([]);
    });

    it('should handle empty array', () => {
      const result = paginate([], 1, 10);
      expect(result.data).toEqual([]);
      expect(result.total).toBe(0);
      expect(result.totalPages).toBe(0);
    });

    it('should handle single-element array', () => {
      const result = paginate([42], 1, 10);
      expect(result.data).toEqual([42]);
      expect(result.totalPages).toBe(1);
    });
  });
});
