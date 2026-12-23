import { Router } from 'express';
import { getAudit } from '../controllers/audit.controller.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();
router.get('/', authorize('TRESORIERE', 'PRESIDENTE'), getAudit);
export default router;
