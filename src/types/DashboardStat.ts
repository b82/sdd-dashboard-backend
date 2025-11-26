export type TrendDirection = 'up' | 'down' | 'neutral';

export interface DashboardStat {
  id: string;
  label: string;
  value: number;
  unit?: string;
  trend: TrendDirection;
  change: number;
}