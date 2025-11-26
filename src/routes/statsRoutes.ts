import { Router } from 'express';
import { getStatsHandler } from '../controllers/statsController';

const router = Router();

router.get('/stats', getStatsHandler);

export default router;