import test from 'node:test';
import assert from 'node:assert/strict';
import { createCotisation, listCotisations } from '../src/services/cotisation.service.js';
import { cotisations, auditEntries } from '../src/store/database.js';

const tresoriere = { id: 'mariama-sow', nom: 'Mariama Sow', role: 'TRESORIERE' };

test('crée une cotisation et une entrée d’audit', () => {
  const beforeCotisations = cotisations.length;
  const beforeAudit = auditEntries.length;
  const result = createCotisation({
    membreId: 'awa-diallo', montant: 2500,
    referenceRecu: 'TEST-UNIQUE-001', type: 'Épargne volontaire'
  }, tresoriere);
  assert.equal(result.montant, 2500);
  assert.equal(cotisations.length, beforeCotisations + 1);
  assert.equal(auditEntries.length, beforeAudit + 1);
});

test('refuse une référence déjà utilisée', () => {
  assert.throws(() => createCotisation({
    membreId: 'awa-diallo', montant: 1000,
    referenceRecu: 'REC-2026-001'
  }, tresoriere), { status: 409 });
});

test('refuse un montant invalide', () => {
  assert.throws(() => createCotisation({
    membreId: 'awa-diallo', montant: 0,
    referenceRecu: 'TEST-INVALID-001'
  }, tresoriere), { status: 400 });
});

test('une membre ne reçoit que ses cotisations', () => {
  const own = listCotisations({ id: 'awa-diallo', role: 'MEMBRE' });
  assert.ok(own.every((item) => item.membreId === 'awa-diallo'));
});
