import { Router } from 'express';
import { getMembres } from '../controllers/membre.controller.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();
router.get('/', authorize('TRESORIERE', 'PRESIDENTE'), getMembres);
export default router;
