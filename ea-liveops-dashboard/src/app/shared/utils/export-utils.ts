export interface IExportColumn {
  key: string;
  header: string;
  formatter?: (value: any) => string;
}

export function exportToCsv<T extends Record<string, any>>(
  data: T[],
  columns: IExportColumn[],
  filename: string
): string {
  const headers = columns.map(col => escapeCSVField(col.header)).join(',');
  const rows = data.map(row =>
    columns.map(col => {
      const value = row[col.key];
      const formatted = col.formatter ? col.formatter(value) : String(value ?? '');
      return escapeCSVField(formatted);
    }).join(',')
  );

  const csv = [headers, ...rows].join('\n');

  if (typeof document !== 'undefined') {
    downloadFile(csv, `${filename}.csv`, 'text/csv');
  }

  return csv;
}

export function exportToJson<T>(data: T[], filename: string): string {
  const json = JSON.stringify(data, null, 2);

  if (typeof document !== 'undefined') {
    downloadFile(json, `${filename}.json`, 'application/json');
  }

  return json;
}

function escapeCSVField(field: string): string {
  if (field.includes(',') || field.includes('"') || field.includes('\n')) {
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function flattenObjectForExport(obj: Record<string, any>, prefix: string = ''): Record<string, string> {
  const result: Record<string, string> = {};
  for (const key of Object.keys(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key]) && !(obj[key] instanceof Date)) {
      Object.assign(result, flattenObjectForExport(obj[key], fullKey));
    } else if (obj[key] instanceof Date) {
      result[fullKey] = (obj[key] as Date).toISOString();
    } else if (Array.isArray(obj[key])) {
      result[fullKey] = obj[key].join('; ');
    } else {
      result[fullKey] = String(obj[key] ?? '');
    }
  }
  return result;
}

export function parseCSV(csvString: string): Record<string, string>[] {
  const lines = csvString.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map(line => {
    const values = parseCsvLine(line);
    const row: Record<string, string> = {};
    headers.forEach((header, i) => {
      row[header] = values[i] || '';
    });
    return row;
  });
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}
