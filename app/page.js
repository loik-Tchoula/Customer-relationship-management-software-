'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ContactsTable from '@/components/ContactsTable';
import { DollarSign, Users, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const [contacts, setContacts] = useState([]);

  async function fetchContacts() {
    const { data } = await supabase
      .from('contacts')
      .select('*, companies(name)')
      .order('created_at', { ascending: false });
    if (data) setContacts(data);
  }

  useEffect(() => {
    fetchContacts();
  }, []);

  const totalPipeline = contacts.reduce((sum, c) => sum + Number(c.deal_value || 0), 0);
  const activeCustomers = contacts.filter((c) => c.status === 'Customer').length;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Sales Overview</h1>
        <p className="text-sm text-slate-500">Track leads, pipeline value, and active customer accounts.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Pipeline Value</p>
            <p className="text-2xl font-bold">${totalPipeline.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Contacts</p>
            <p className="text-2xl font-bold">{contacts.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">Closed Customers</p>
            <p className="text-2xl font-bold">{activeCustomers}</p>
          </div>
        </div>
      </div>

      {/* Customer Data Table */}
      <ContactsTable initialContacts={contacts} onRefresh={fetchContacts} />
    </div>
  );
}
