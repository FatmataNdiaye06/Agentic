export function buildCotisation({ id, membre, montant, referenceRecu, type }) {
  return {
    id,
    membreId: membre.id,
    membreNom: membre.nom,
    montant,
    referenceRecu: referenceRecu.trim(),
    type: (type || 'Épargne régulière').trim(),
    createdAt: new Date().toISOString()
  };
}
