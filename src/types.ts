export type ModuleKey =
  | 'dashboard'
  | 'sales'
  | 'inventory'
  | 'products'
  | 'customers'
  | 'taxes'
  | 'reports'
  | 'settings'

export interface NavItem {
  key: ModuleKey
  label: string
  href: string
  icon: string
  badge?: string
  description?: string
}

export interface MetricCardData {
  title: string
  value: string
  subtitle: string
  positive?: boolean
}

export interface InventoryRow {
  name: string
  size: string
  color: string
  stock: string
}

export interface TransactionRow {
  orderId: string
  date: string
  sku: string
  qty: string
  status: 'Delivered' | 'Paid'
}
