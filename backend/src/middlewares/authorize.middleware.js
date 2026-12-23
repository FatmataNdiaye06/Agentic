import { HttpError } from '../utils/HttpError.js';

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new HttpError(403, 'Action interdite pour ce profil.'));
    }
    next();
  };
}
