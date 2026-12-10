
'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { CheckCircle2, AlertCircle, Save } from 'lucide-react';

export default function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState('PulseCRM Workspace');
  const [adminEmail, setAdminEmail] = useState('admin@example.com');
  const [currency, setCurrency] = useState('USD ($)');
  const [saved, setSaved] = useState(false);
  const [dbStatus, setDbStatus] = useState('checking');

  useEffect(() => {
    async function checkSupabase() {
      const { error } = await supabase.from('companies').select('id').limit(1);
      setDbStatus(error ? 'error' : 'connected');
    }
    checkSupabase();
  }, []);

  function handleSave(e) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Workspace Settings</h1>
        <p className="text-sm text-slate-500">Manage your CRM preferences and verify database connectivity.</p>
      </div>

      {/* Supabase Health Check Card */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Supabase Database Connection</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Verifies environment variables configured on local or Vercel deployment.
          </p>
        </div>
        {dbStatus === 'checking' && (
          <span className="text-xs font-medium text-slate-500">Checking...</span>
        )}
        {dbStatus === 'connected' && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="w-4 h-4" /> Connected
          </span>
        )}
        {dbStatus === 'error' && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700">
            <AlertCircle className="w-4 h-4" /> Connection Error
          </span>
        )}
      </div>

      {/* General Preferences Form */}
      <form onSubmit={handleSave} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <h2 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">
          General Preferences
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Workspace Name
            </label>
            <input
              type="text"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Admin Email
            </label>
            <input
              type="email"
              value={adminEmail}
              onChange={(e) => setAdminEmail(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Default Currency
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="USD ($)">USD ($)</option>
              <option value="XAF (FCFA)">XAF (FCFA)</option>
              <option value="EUR (€)">EUR (€)</option>
              <option value="GBP (£)">GBP (£)</option>
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          {saved ? (
            <span className="text-sm text-emerald-600 font-medium">Settings saved!</span>
          ) : (
            <span />
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
