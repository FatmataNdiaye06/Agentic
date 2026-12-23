import { membres } from '../store/database.js';

export function getMembres(req, res) {
  res.status(200).json({
    success: true,
    data: membres.filter((membre) => membre.role === 'MEMBRE' && membre.actif)
  });
}
