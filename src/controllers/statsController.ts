import type { Request, Response } from 'express';
import { getDashboardStats } from '../services/statsService';

export function getStatsHandler(_req: Request, res: Response) {
  const stats = getDashboardStats();
  res.json(stats);
}