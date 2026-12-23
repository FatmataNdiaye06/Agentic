// Store mémoire : les données sont réinitialisées au redémarrage du serveur.
export const membres = [
  { id: 'mariama-sow', nom: 'Mariama Sow', role: 'TRESORIERE', actif: true },
  { id: 'aminata-fall', nom: 'Aminata Fall', role: 'PRESIDENTE', actif: true },
  { id: 'awa-diallo', nom: 'Awa Diallo', role: 'MEMBRE', actif: true },
  { id: 'fatou-ndiaye', nom: 'Fatou Ndiaye', role: 'MEMBRE', actif: true }
];

export const cotisations = [
  { id: 1, membreId: 'awa-diallo', membreNom: 'Awa Diallo', montant: 5000, referenceRecu: 'REC-2026-001', type: 'Épargne régulière', createdAt: '2026-12-01T10:00:00.000Z' },
  { id: 2, membreId: 'fatou-ndiaye', membreNom: 'Fatou Ndiaye', montant: 10000, referenceRecu: 'REC-2026-002', type: 'Épargne volontaire', createdAt: '2026-12-03T11:30:00.000Z' },
  { id: 3, membreId: 'awa-diallo', membreNom: 'Awa Diallo', montant: 5000, referenceRecu: 'REC-2026-003', type: 'Épargne régulière', createdAt: '2026-12-10T09:15:00.000Z' }
];

export const auditEntries = [
  { id: 1, action: 'COTISATION_ENREGISTREE', acteurId: 'mariama-sow', acteurNom: 'Mariama Sow', membreId: 'awa-diallo', membreNom: 'Awa Diallo', montant: 5000, referenceRecu: 'REC-2026-001', createdAt: '2026-12-01T10:00:00.000Z' },
  { id: 2, action: 'COTISATION_ENREGISTREE', acteurId: 'mariama-sow', acteurNom: 'Mariama Sow', membreId: 'fatou-ndiaye', membreNom: 'Fatou Ndiaye', montant: 10000, referenceRecu: 'REC-2026-002', createdAt: '2026-12-03T11:30:00.000Z' },
  { id: 3, action: 'COTISATION_ENREGISTREE', acteurId: 'mariama-sow', acteurNom: 'Mariama Sow', membreId: 'awa-diallo', membreNom: 'Awa Diallo', montant: 5000, referenceRecu: 'REC-2026-003', createdAt: '2026-12-10T09:15:00.000Z' }
];

export function nextCotisationId() {
  return cotisations.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
export function nextAuditId() {
  return auditEntries.reduce((max, item) => Math.max(max, item.id), 0) + 1;
}
