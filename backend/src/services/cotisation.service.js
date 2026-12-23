import { cotisations, auditEntries, nextCotisationId, nextAuditId } from '../store/database.js';
import { validateCotisation } from '../validators/cotisation.validator.js';
import { buildCotisation } from '../models/cotisation.model.js';
import { buildAuditEntry } from '../models/audit.model.js';
import { HttpError } from '../utils/HttpError.js';

export function listCotisations(user) {
  // La restriction est appliquée côté serveur, jamais par le seul frontend.
  if (user.role === 'MEMBRE') {
    return cotisations.filter((item) => item.membreId === user.id);
  }
  return [...cotisations].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function createCotisation(payload, acteur) {
  const validated = validateCotisation(payload);

  if (cotisations.some((item) => item.referenceRecu.toLowerCase() === validated.referenceRecu.toLowerCase())) {
    throw new HttpError(409, 'Cette référence de reçu existe déjà.');
  }

  const cotisation = buildCotisation({ id: nextCotisationId(), ...validated });
  cotisations.push(cotisation);

  const audit = buildAuditEntry({ id: nextAuditId(), acteur, cotisation });
  auditEntries.push(audit);

  return cotisation;
}
