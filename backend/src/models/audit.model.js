export function buildAuditEntry({ id, acteur, cotisation }) {
  return Object.freeze({
    id,
    action: 'COTISATION_ENREGISTREE',
    acteurId: acteur.id,
    acteurNom: acteur.nom,
    membreId: cotisation.membreId,
    membreNom: cotisation.membreNom,
    montant: cotisation.montant,
    referenceRecu: cotisation.referenceRecu,
    createdAt: new Date().toISOString()
  });
}
