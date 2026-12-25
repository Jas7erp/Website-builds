import test from 'node:test';
import assert from 'node:assert/strict';
import { controleerPublicatie, vindOnbevestigd } from '../src/data/controle.ts';

const data = { telefoon: { waarde: '06', bevestigd: false }, kvk: { waarde: '1', bevestigd: true }, diensten: [{ bevestigd: false }] };

test('vindt onbevestigde gegevens, ook in lijsten', () => {
  assert.deepEqual(vindOnbevestigd(data), ['telefoon', 'diensten.0']);
});

test('blokkeert publicatie alleen buiten de conceptversie', () => {
  assert.throws(() => controleerPublicatie(false, data), /telefoon/);
  assert.doesNotThrow(() => controleerPublicatie(true, data));
  assert.doesNotThrow(() => controleerPublicatie(false, { kvk: data.kvk }));
});
