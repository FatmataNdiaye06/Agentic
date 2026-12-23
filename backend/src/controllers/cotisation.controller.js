import { listCotisations, createCotisation } from '../services/cotisation.service.js';

export function getCotisations(req, res) {
  res.status(200).json({ success: true, data: listCotisations(req.user) });
}

export function postCotisation(req, res) {
  const cotisation = createCotisation(req.body, req.user);
  res.status(201).json({ success: true, message: 'Cotisation enregistrée avec succès.', data: cotisation });
}
