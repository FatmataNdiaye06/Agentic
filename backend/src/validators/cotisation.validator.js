import { HttpError } from '../utils/HttpError.js';
import { membres } from '../store/database.js';

export function validateCotisation(payload) {
  const { membreId, montant, referenceRecu } = payload || {};

  if (!membreId || typeof membreId !== 'string') {
    throw new HttpError(400, 'Le choix de la membre est obligatoire.');
  }
  const membre = membres.find((item) => item.id === membreId && item.actif);
  if (!membre || membre.role !== 'MEMBRE') {
    throw new HttpError(400, 'La membre sélectionnée est invalide.');
  }
  if (!Number.isInteger(montant) || montant <= 0 || montant > 5000000) {
    throw new HttpError(400, 'Le montant doit être un entier entre 1 et 5 000 000 FCFA.');
  }
  if (typeof referenceRecu !== 'string' || !referenceRecu.trim()) {
    throw new HttpError(400, 'La référence du reçu est obligatoire.');
  }
  return { membre, montant, referenceRecu: referenceRecu.trim(), type: payload.type || 'Épargne régulière' };
}
