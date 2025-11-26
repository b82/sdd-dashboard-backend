import type { DashboardStat } from '../types/DashboardStat';

export function getDashboardStats(): DashboardStat[] {
  return [
    {
      id: 'revenue',
      label: 'Monthly revenue',
      value: 48200,
      unit: '€',
      trend: 'up',
      change: 12.5,
    },
    {
      id: 'active-users',
      label: 'Active users',
      value: 1340,
      unit: 'users',
      trend: 'up',
      change: 5.2,
    },
    {
      id: 'conversion',
      label: 'Conversion rate',
      value: 3.8,
      unit: '%',
      trend: 'down',
      change: -0.6,
    },
    {
      id: 'avg-session',
      label: 'Avg session time',
      value: 7.2,
      unit: 'min',
      trend: 'neutral',
      change: 0.0,
    },
    {
      id: 'tickets-open',
      label: 'Open tickets',
      value: 27,
      unit: 'tickets',
      trend: 'down',
      change: -8.3,
    },
    {
      id: 'nps',
      label: 'Net Promoter Score',
      value: 42,
      unit: 'score',
      trend: 'up',
      change: 3.1,
    },
  ];
}