import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NEPALI_VOICE_PRESETS,
  buildNepaliOrderAnnouncement,
  buildNepaliOrderPreparingAnnouncement,
  buildNepaliCustomerOrderAnnouncement,
  getSavedNepaliVoice,
  pickNaturalNepaliFallbackVoice,
} from './nepaliVoice';

test('default voice is natural best Kore with normal 1.0x playbackRate', () => {
  assert.equal(getSavedNepaliVoice(), 'Kore');
  const ids = NEPALI_VOICE_PRESETS.map((v) => v.id);
  assert.ok(ids.includes('Kore'));
  assert.ok(ids.includes('Puck'));
  assert.ok(ids.includes('Charon'));
  assert.ok(ids.includes('Zephyr'));

  for (const preset of NEPALI_VOICE_PRESETS) {
    assert.equal(preset.playbackRate, 1.0);
    assert.match(preset.style, /natural/i);
    assert.match(preset.style, /nepali/i);
    assert.doesNotMatch(preset.label, /deep|bass/i);
  }
});

test('pickNaturalNepaliFallbackVoice prioritizes Nepali and Hindi voices cleanly', () => {
  const voices = [
    { name: 'Samantha', lang: 'en-US' },
    { name: 'Google हिन्दी', lang: 'hi-IN' },
    { name: 'Google नेपाली', lang: 'ne-NP' },
  ];
  const picked = pickNaturalNepaliFallbackVoice(voices);
  assert.equal(picked.voice?.lang, 'ne-NP');
  assert.equal(picked.useNepaliScript, true);

  const hindiOnly = [
    { name: 'Samantha', lang: 'en-US' },
    { name: 'Lekha', lang: 'hi-IN' },
  ];
  const pickedHindi = pickNaturalNepaliFallbackVoice(hindiOnly);
  assert.equal(pickedHindi.voice?.lang, 'hi-IN');
  assert.equal(pickedHindi.useNepaliScript, true);
});

test('buildNepaliOrderAnnouncement formats ready and completed sentences in Nepali', () => {
  const ready = buildNepaliOrderAnnouncement('Table 15 (Terrace Lounge)', 'Ready');
  assert.equal(ready.displayNepali, 'टेबल नम्बर १५ को अर्डर कम्प्लिट भयो');
  assert.equal(ready.spokenNepali, 'टेबल नम्बर पन्ध्र को अर्डर कम्प्लिट भयो।');
  assert.equal(ready.romanizedText, 'Table number 15 ko order complete vayo');

  const completed = buildNepaliOrderAnnouncement('Table 22 (Balcony)', 'Completed');
  assert.equal(completed.displayNepali, 'टेबल नम्बर २२ को अर्डर कम्प्लिट भयो');
});

test('buildNepaliOrderPreparingAnnouncement formats preparing state in Nepali', () => {
  const prep = buildNepaliOrderPreparingAnnouncement('Table 3 (Rooftop View)');
  assert.equal(prep.displayNepali, 'टेबल नम्बर ३ को अर्डर तयार हुँदैछ');
  assert.equal(prep.spokenNepali, 'टेबल नम्बर तीन को अर्डर तयार हुँदैछ।');
  assert.equal(prep.romanizedText, 'Table number 3 ko order tayar hudaichha');
});

test('buildNepaliCustomerOrderAnnouncement formats ordered items and quantities in Nepali', () => {
  const cust = buildNepaliCustomerOrderAnnouncement({
    tableName: 'Table 4 (Garden)',
    items: [
      { name: 'Signature Buff Jhol Momo', quantity: 2 },
      { name: 'Masala Chiya', quantity: 1 },
    ],
  });
  assert.equal(
    cust.displayNepali,
    'टेबल नम्बर ४ को नयाँ अर्डर: २ Signature Buff Jhol Momo, १ Masala Chiya'
  );
  assert.equal(
    cust.spokenNepali,
    'टेबल नम्बर चार बाट ग्राहकले अर्डर गर्नुभयो। दुई Signature Buff Jhol Momo, एक Masala Chiya।'
  );
});
