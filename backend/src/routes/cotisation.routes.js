import { Router } from 'express';
import { getCotisations, postCotisation } from '../controllers/cotisation.controller.js';
import { authorize } from '../middlewares/authorize.middleware.js';

const router = Router();
router.get('/', getCotisations);
router.post('/', authorize('TRESORIERE'), postCotisation);
export default router;
