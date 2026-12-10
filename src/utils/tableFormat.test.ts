import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractTableNumberFromName,
  extractZoneFromName,
  formatTableDisplayName,
  getNextTableNumber,
  sortTablesByNumber,
} from './tableFormat';
import {
  buildNepaliOrderAnnouncement,
  buildNepaliCustomerOrderAnnouncement,
} from './nepaliVoice';

test('extractTableNumberFromName extracts explicit or embedded table numbers', () => {
  assert.equal(extractTableNumberFromName('Table 3 (Rooftop View)'), '3');
  assert.equal(extractTableNumberFromName('Table #12 (VIP)'), '12');
  assert.equal(extractTableNumberFromName('Table 3 (Rooftop View)', '15'), '15');
  assert.equal(extractTableNumberFromName('VIP-7 Lounge'), '7');
});

test('extractZoneFromName reads zone from parentheses or explicit zone', () => {
  assert.equal(extractZoneFromName('Table 3 (Rooftop View)'), 'Rooftop View');
  assert.equal(extractZoneFromName('Table 3 (Rooftop View)', 'Terrace'), 'Terrace');
  assert.equal(extractZoneFromName('Table 8'), '');
});

test('formatTableDisplayName formats table number and optional zone cleanly', () => {
  assert.equal(formatTableDisplayName('15', 'Terrace Lounge'), 'Table 15 (Terrace Lounge)');
  assert.equal(formatTableDisplayName(22, ''), 'Table 22');
  assert.equal(formatTableDisplayName('A-4', 'Garden', 'Booth'), 'Booth A-4 (Garden)');
});

test('getNextTableNumber suggests next sequential table number', () => {
  const sample = [
    { name: 'Table 1 (Indoor VIP)' },
    { name: 'Table 3 (Rooftop View)' },
    { tableNumber: '7', name: 'Table 7' },
  ];
  assert.equal(getNextTableNumber(sample), '8');
  assert.equal(getNextTableNumber([]), '1');
});

test('sortTablesByNumber orders tables numerically ascending', () => {
  const unsorted = [
    { id: 'a', name: 'Table 12 (VIP)' },
    { id: 'b', name: 'Table 2 (Indoor)' },
    { id: 'c', name: 'Table 5 (Garden)' },
  ];
  const sorted = sortTablesByNumber(unsorted);
  assert.deepEqual(
    sorted.map((t) => t.id),
    ['b', 'c', 'a']
  );
});

test('Nepali voice announcements reflect customized table numbers', () => {
  const formatted = formatTableDisplayName('15', 'Terrace Lounge');
  const ready = buildNepaliOrderAnnouncement(formatted, 'Ready');
  assert.equal(ready.tableNumber, '15');
  assert.equal(ready.displayNepali, 'टेबल नम्बर १५ को अर्डर कम्प्लिट भयो');

  const customer = buildNepaliCustomerOrderAnnouncement({
    tableName: formatted,
    items: [{ name: 'Buff Momo', quantity: 2 }],
  });
  assert.equal(customer.tableNumber, '15');
  assert.equal(customer.displayNepali, 'टेबल नम्बर १५ को नयाँ अर्डर: २ Buff Momo');
});
