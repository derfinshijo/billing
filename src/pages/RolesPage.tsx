import React, { useEffect, useState } from 'react';
import { db } from '../config/firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { RolePermission } from '../types/erp';
import { Shield, Plus } from 'lucide-react';

export default function RolesPage() {
  const [roles, setRoles] = useState<RolePermission[]>([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'roles_permissions'), (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as any)
      })) as RolePermission[];
      setRoles(data);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-slate-50 space-y-6 h-screen">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="text-blue-600 w-6 h-6" /> Role Management
          </h1>
          <p className="text-sm text-slate-500">Create and manage custom roles with specific permissions</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2 text-sm shadow-sm transition">
          <Plus className="w-4 h-4" /> Create Role
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div key={role.id} className="bg-white border border-slate-100 rounded-xl shadow-sm p-6 flex flex-col justify-between hover:shadow-md transition">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-2.5 rounded-xl text-blue-600">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-base">{role.name}</h3>
                    <p className="text-xs text-slate-400 font-medium">{role.description}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-semibold tracking-wide ${role.type === 'System' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-purple-50 text-purple-600 border border-purple-100'}`}>
                  {role.type}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl mb-4">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Page Access</span>
                  <p className="text-xl font-bold text-slate-800 mt-0.5">{role.pageAccessCount}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium">Permissions</span>
                  <p className="text-xl font-bold text-slate-800 mt-0.5">{role.permissionsCount}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {role.allowedModules?.slice(0, 4).map((mod, i) => (
                  <span key={i} className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-md font-medium">
                    {mod}
                  </span>
                ))}
                {role.allowedModules?.length > 4 && (
                  <span className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-md font-bold">
                    +{role.allowedModules.length - 4} more
                  </span>
                )}
              </div>
            </div>

            <button className="w-full border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium py-2 rounded-xl text-sm transition mt-auto">
              Edit Role
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
