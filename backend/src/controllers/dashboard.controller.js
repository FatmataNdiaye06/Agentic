import { getDashboard } from '../services/dashboard.service.js';

export function getDashboardController(req, res) {
  res.status(200).json({ success: true, data: getDashboard(req.user) });
}
