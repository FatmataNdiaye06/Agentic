import { membres, cotisations } from '../store/database.js';

export function getDashboard(user) {
  const total = cotisations.reduce((sum, item) => sum + item.montant, 0);
  const totalMembers = membres.filter((item) => item.role === 'MEMBRE' && item.actif).length;
  const result = {
    soldeGlobal: total,
    nombreCotisations: cotisations.length,
    membresActives: totalMembers
  };

  if (user.role === 'MEMBRE') {
    result.soldePersonnel = cotisations
      .filter((item) => item.membreId === user.id)
      .reduce((sum, item) => sum + item.montant, 0);
  }
  return result;
}
