export interface TableLike {
  id?: string;
  name?: string;
  tableNumber?: string | number | null;
  zone?: string | null;
}

export function extractTableNumberFromName(
  name?: string,
  explicitNumber?: string | number | null
): string {
  if (
    explicitNumber !== undefined &&
    explicitNumber !== null &&
    String(explicitNumber).trim() !== ''
  ) {
    return String(explicitNumber).trim();
  }

  const clean = (name || '').trim();
  const tableMatch = clean.match(/\btable\s*#?\s*([a-z0-9-]+)/i);
  if (tableMatch && tableMatch[1]) {
    return tableMatch[1];
  }

  const numMatch = clean.match(/(\d+)/);
  if (numMatch && numMatch[1]) {
    return numMatch[1];
  }

  return '';
}

export function extractZoneFromName(
  name?: string,
  explicitZone?: string | null
): string {
  if (explicitZone !== undefined && explicitZone !== null) {
    return explicitZone.trim();
  }

  const clean = (name || '').trim();
  const parenMatch = clean.match(/\(([^)]+)\)/);
  if (parenMatch && parenMatch[1]) {
    return parenMatch[1].trim();
  }

  return '';
}

export function formatTableDisplayName(
  tableNumber: string | number,
  zone?: string | null,
  prefix = 'Table'
): string {
  const num = String(tableNumber || '').trim();
  const cleanZone = (zone || '').trim();
  const cleanPrefix = (prefix || 'Table').trim();

  if (!num && cleanZone) {
    return cleanZone;
  }
  if (!num) {
    return 'Table 1';
  }
  if (cleanZone) {
    return `${cleanPrefix} ${num} (${cleanZone})`;
  }
  return `${cleanPrefix} ${num}`;
}

export function getNextTableNumber(tables: TableLike[]): string {
  let maxNum = 0;
  for (const t of tables) {
    const raw = extractTableNumberFromName(t.name, t.tableNumber);
    const parsed = parseInt(raw.replace(/\D/g, ''), 10);
    if (!Number.isNaN(parsed) && parsed > maxNum) {
      maxNum = parsed;
    }
  }
  return String(maxNum + 1);
}

export function sortTablesByNumber<T extends TableLike>(tables: T[]): T[] {
  return [...tables].sort((a, b) => {
    const numAStr = extractTableNumberFromName(a.name, a.tableNumber);
    const numBStr = extractTableNumberFromName(b.name, b.tableNumber);
    const numA = parseInt(numAStr.replace(/\D/g, ''), 10);
    const numB = parseInt(numBStr.replace(/\D/g, ''), 10);

    if (!Number.isNaN(numA) && !Number.isNaN(numB) && numA !== numB) {
      return numA - numB;
    }
    return (a.name || '').localeCompare(b.name || '');
  });
}
