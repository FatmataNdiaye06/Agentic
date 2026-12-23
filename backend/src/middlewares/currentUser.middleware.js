import { membres } from '../store/database.js';
import { HttpError } from '../utils/HttpError.js';

// Identité simulée pour le MVP local uniquement.
export function currentUser(req, res, next) {
  const userId = req.header('x-user-id');
  const role = req.header('x-user-role');
  const user = membres.find((item) => item.id === userId && item.role === role);

  if (!user) {
    return next(new HttpError(403, 'Profil de démonstration absent ou invalide.'));
  }

  req.user = user;
  next();
}
