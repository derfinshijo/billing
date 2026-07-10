/**
 * Seed Firestore with demo data.
 *
 * Usage:
 * 1. Install firebase-admin: `npm install firebase-admin --save`
 * 2. Set GOOGLE_APPLICATION_CREDENTIALS to your service account JSON path:
 *    Windows (PowerShell): $env:GOOGLE_APPLICATION_CREDENTIALS = 'C:\path\to\sa.json'
 * 3. Run: `npm run seed`
 */

import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';

async function main() {
  // Initialize with Application Default Credentials (use GOOGLE_APPLICATION_CREDENTIALS)
  try {
    admin.initializeApp({ credential: admin.credential.applicationDefault() });
  } catch (err) {
    console.error('Failed to initialize Firebase Admin SDK:', err);
    process.exit(1);
  }

  const db = admin.firestore();

  // metrics_summary collection (single doc)
  const metricsDocRef = db.collection('metrics_summary').doc('summary');
  await metricsDocRef.set({
    totalLeads: 1240,
    activeDeals: 84,
    totalSalesRevenue: 9870,
    winRate: 27,
  });

  // lead_status_breakdown: create several docs with counts
  const leadStatuses = [
    { id: 'New', count: 540 },
    { id: 'Contacted', count: 320 },
    { id: 'Qualified', count: 200 },
    { id: 'Won', count: 80 },
  ];

  for (const s of leadStatuses) {
    await db.collection('lead_status_breakdown').doc(s.id).set({ count: s.count });
  }

  // roles_permissions: sample roles
  const roles = [
    {
      id: 'admin',
      name: 'Administrator',
      type: 'System',
      description: 'Full access to all modules',
      pageAccessCount: 12,
      permissionsCount: 48,
      assignedUsers: 2,
      allowedModules: ['Billing', 'Inventory', 'Reports', 'Settings', 'Users'],
    },
    {
      id: 'sales',
      name: 'Sales Rep',
      type: 'Custom',
      description: 'Access to leads and deals',
      pageAccessCount: 6,
      permissionsCount: 12,
      assignedUsers: 8,
      allowedModules: ['Leads', 'Deals', 'Reports'],
    },
  ];

  for (const r of roles) {
    const docRef = db.collection('roles_permissions').doc(r.id);
    // remove id from data
    const { id, ...data } = r;
    await docRef.set(data);
  }

  console.log('Firestore seeded successfully.');
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
