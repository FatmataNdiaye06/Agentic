import { auditEntries } from '../store/database.js';

export function listAuditEntries() {
  return [...auditEntries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
