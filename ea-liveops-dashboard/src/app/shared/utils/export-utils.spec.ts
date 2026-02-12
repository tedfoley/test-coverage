import {
  exportToCsv,
  exportToJson,
  IExportColumn,
  flattenObjectForExport,
  parseCSV
} from './export-utils';

describe('export-utils', () => {

  let mockLink: any;
  let createObjectURLSpy: jasmine.Spy;
  let revokeObjectURLSpy: jasmine.Spy;

  beforeEach(() => {
    mockLink = {
      href: '',
      download: '',
      click: jasmine.createSpy('click'),
    };
    spyOn(document, 'createElement').and.returnValue(mockLink);
    spyOn(document.body, 'appendChild').and.stub();
    spyOn(document.body, 'removeChild').and.stub();
    createObjectURLSpy = spyOn(URL, 'createObjectURL').and.returnValue('blob:test-url');
    revokeObjectURLSpy = spyOn(URL, 'revokeObjectURL').and.stub();
  });

  describe('exportToCsv', () => {
    const columns: IExportColumn[] = [
      { key: 'name', header: 'Name' },
      { key: 'age', header: 'Age' }
    ];

    const data = [
      { name: 'Alice', age: 30 },
      { name: 'Bob', age: 25 }
    ];

    it('should return valid CSV string', () => {
      const csv = exportToCsv(data, columns, 'test');
      expect(csv).toBe('Name,Age\nAlice,30\nBob,25');
    });

    it('should trigger file download', () => {
      exportToCsv(data, columns, 'test');
      expect(document.createElement).toHaveBeenCalledWith('a');
      expect(mockLink.click).toHaveBeenCalled();
      expect(mockLink.download).toBe('test.csv');
    });

    it('should handle empty data array', () => {
      const csv = exportToCsv([], columns, 'empty');
      expect(csv).toBe('Name,Age');
    });

    it('should escape fields with commas', () => {
      const dataWithComma = [{ name: 'Doe, Jane', age: 28 }];
      const csv = exportToCsv(dataWithComma, columns, 'test');
      expect(csv).toContain('"Doe, Jane"');
    });

    it('should escape fields with double quotes', () => {
      const dataWithQuote = [{ name: 'She said "hi"', age: 22 }];
      const csv = exportToCsv(dataWithQuote, columns, 'test');
      expect(csv).toContain('"She said ""hi"""');
    });

    it('should escape fields with newlines', () => {
      const dataWithNewline = [{ name: 'Line1\nLine2', age: 33 }];
      const csv = exportToCsv(dataWithNewline, columns, 'test');
      expect(csv).toContain('"Line1\nLine2"');
    });

    it('should apply custom column formatter', () => {
      const columnsWithFormatter: IExportColumn[] = [
        { key: 'name', header: 'Name' },
        { key: 'age', header: 'Age', formatter: (v: number) => `${v} years` }
      ];
      const csv = exportToCsv(data, columnsWithFormatter, 'test');
      expect(csv).toContain('30 years');
      expect(csv).toContain('25 years');
    });

    it('should handle null/undefined values', () => {
      const dataWithNull = [{ name: null, age: undefined }];
      const csv = exportToCsv(dataWithNull as any, columns, 'test');
      expect(csv).toContain('Name,Age');
    });
  });

  describe('exportToJson', () => {
    const data = [{ id: 1, name: 'Test' }];

    it('should return pretty-printed JSON', () => {
      const json = exportToJson(data, 'test');
      expect(JSON.parse(json)).toEqual(data);
    });

    it('should trigger download', () => {
      exportToJson(data, 'test');
      expect(mockLink.click).toHaveBeenCalled();
      expect(mockLink.download).toBe('test.json');
    });

    it('should handle empty array', () => {
      const json = exportToJson([], 'empty');
      expect(JSON.parse(json)).toEqual([]);
    });
  });

  describe('flattenObjectForExport', () => {
    it('should flatten a simple object', () => {
      const obj = { a: 'hello', b: 42 };
      const result = flattenObjectForExport(obj);
      expect(result).toEqual({ a: 'hello', b: '42' });
    });

    it('should flatten nested objects', () => {
      const obj = { a: { b: { c: 'deep' } } };
      const result = flattenObjectForExport(obj);
      expect(result).toEqual({ 'a.b.c': 'deep' });
    });

    it('should handle 3+ levels of nesting', () => {
      const obj = { l1: { l2: { l3: { l4: 'val' } } } };
      const result = flattenObjectForExport(obj);
      expect(result).toEqual({ 'l1.l2.l3.l4': 'val' });
    });

    it('should convert Date to ISO string', () => {
      const date = new Date('2025-01-01T00:00:00.000Z');
      const result = flattenObjectForExport({ date });
      expect(result['date']).toBe('2025-01-01T00:00:00.000Z');
    });

    it('should join arrays with semicolons', () => {
      const result = flattenObjectForExport({ tags: ['a', 'b', 'c'] });
      expect(result['tags']).toBe('a; b; c');
    });

    it('should handle null values', () => {
      const result = flattenObjectForExport({ key: null });
      expect(result['key']).toBe('');
    });

    it('should handle empty object', () => {
      expect(flattenObjectForExport({})).toEqual({});
    });

    it('should use prefix', () => {
      const result = flattenObjectForExport({ x: 1 }, 'pre');
      expect(result).toEqual({ 'pre.x': '1' });
    });
  });

  describe('parseCSV', () => {
    it('should parse simple CSV', () => {
      const csv = 'Name,Age\nAlice,30\nBob,25';
      const result = parseCSV(csv);
      expect(result.length).toBe(2);
      expect(result[0]['Name']).toBe('Alice');
      expect(result[0]['Age']).toBe('30');
      expect(result[1]['Name']).toBe('Bob');
    });

    it('should return empty array for header-only CSV', () => {
      expect(parseCSV('Name,Age')).toEqual([]);
    });

    it('should return empty array for empty string', () => {
      expect(parseCSV('')).toEqual([]);
    });

    it('should handle quoted fields with commas', () => {
      const csv = 'Name,Location\n"Doe, Jane",NYC';
      const result = parseCSV(csv);
      expect(result[0]['Name']).toBe('Doe, Jane');
    });

    it('should handle quoted fields with escaped quotes', () => {
      const csv = 'Name,Quote\nAlice,"She said ""hi"""';
      const result = parseCSV(csv);
      expect(result[0]['Quote']).toBe('She said "hi"');
    });

    it('should handle missing values', () => {
      const csv = 'A,B,C\n1,,3';
      const result = parseCSV(csv);
      expect(result[0]['B']).toBe('');
    });
  });

  describe('round-trip: exportToCsv then parseCSV', () => {
    it('should round-trip simple data', () => {
      const columns: IExportColumn[] = [
        { key: 'name', header: 'Name' },
        { key: 'score', header: 'Score' }
      ];
      const data = [
        { name: 'Alice', score: 95 },
        { name: 'Bob', score: 88 }
      ];

      const csv = exportToCsv(data, columns, 'roundtrip');
      const parsed = parseCSV(csv);
      expect(parsed.length).toBe(2);
      expect(parsed[0]['Name']).toBe('Alice');
      expect(parsed[0]['Score']).toBe('95');
      expect(parsed[1]['Name']).toBe('Bob');
    });

    it('should round-trip data with special characters', () => {
      const columns: IExportColumn[] = [
        { key: 'name', header: 'Name' },
        { key: 'bio', header: 'Bio' }
      ];
      const data = [
        { name: 'Test', bio: 'Has "quotes" and, commas' }
      ];

      const csv = exportToCsv(data, columns, 'special');
      const parsed = parseCSV(csv);
      expect(parsed[0]['Bio']).toBe('Has "quotes" and, commas');
    });
  });
});
