export interface MetricSummary {
  totalRevenue: number;
  activeDeals: number;
  totalLeads: number;
  winRate: number;
}

export interface LeadStatusItem {
  status: string;
  count: number;
  percentage: number;
}

export interface RolePermission {
  id: string;
  name: string;
  type: 'System' | 'Custom';
  description: string;
  pageAccessCount: number;
  permissionsCount: number;
  assignedUsers: number;
  allowedModules: string[];
}
