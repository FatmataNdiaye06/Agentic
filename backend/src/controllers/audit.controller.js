import { listAuditEntries } from '../services/audit.service.js';

export function getAudit(req, res) {
  res.status(200).json({ success: true, data: listAuditEntries() });
}
