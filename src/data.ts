import type { InventoryRow, MetricCardData, NavItem, TransactionRow } from './types'

export const navItems: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', href: '/', icon: '◉' },
  { key: 'sales', label: 'Sales & Orders', href: '/sales', icon: '◌', badge: 'Live', description: 'Replaces Kitchen Queue/History' },
  { key: 'inventory', label: 'Stock & Inventory', href: '/inventory', icon: '⬢' },
  { key: 'products', label: 'Product Matrix', href: '/products', icon: '⬡' },
  { key: 'customers', label: 'Customers (CRM)', href: '/customers', icon: '◍' },
  { key: 'taxes', label: 'Tax Slabs', href: '/taxes', icon: '◎' },
  { key: 'reports', label: 'Reports', href: '/reports', icon: '◐' },
  { key: 'settings', label: 'Settings', href: '/settings', icon: '◑' },
]

export const metrics: MetricCardData[] = [
  { title: 'Revenue', value: '₹14,80,000', subtitle: 'Month to Date / Sales Inflow', positive: true },
  { title: 'Operating Expenses', value: '₹6,15,000', subtitle: 'Cash Outflow', positive: false },
  { title: 'Tax Liability', value: '₹2,34,500', subtitle: 'GST Payable / GSTR-1 Pending', positive: true },
]

export const inventoryRows: InventoryRow[] = [
  { name: 'T-Shirt Classic', size: 'S', color: 'Black', stock: '145' },
  { name: 'Denim Jacket', size: 'M', color: 'Indigo', stock: '84' },
  { name: 'Cotton Shirt', size: 'L', color: 'White', stock: '62' },
]

export const transactions: TransactionRow[] = [
  { orderId: 'AUR-1042', date: '08 Jul', sku: 'TS-CL-001', qty: '2', status: 'Delivered' },
  { orderId: 'AUR-1041', date: '07 Jul', sku: 'DJ-IND-002', qty: '1', status: 'Paid' },
  { orderId: 'AUR-1040', date: '06 Jul', sku: 'CS-WH-003', qty: '4', status: 'Delivered' },
]
