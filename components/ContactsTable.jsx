'use client';
import { useState } from 'react';
import { Search, Plus, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const statusColors = {
  Lead: 'bg-slate-100 text-slate-700',
  Contacted: 'bg-blue-100 text-blue-700',
  Proposal: 'bg-amber-100 text-amber-700',
  Customer: 'bg-emerald-100 text-emerald-700',
};

export default function ContactsTable({ initialContacts, onRefresh }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newValue, setNewValue] = useState('');

  const filteredContacts = initialContacts.filter((contact) => {
    const matchesSearch =
      contact.full_name.toLowerCase().includes(search.toLowerCase()) ||
      contact.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || contact.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  async function handleAddContact(e) {
    e.preventDefault();
    if (!newName || !newEmail) return;

    const { error } = await supabase.from('contacts').insert([
      {
        full_name: newName,
        email: newEmail,
        deal_value: parseFloat(newValue) || 0,
        status: 'Lead',
      },
    ]);

    if (!error) {
      setNewName('');
      setNewEmail('');
      setNewValue('');
      onRefresh();
    }
  }

  async function handleDelete(id) {
    await supabase.from('contacts').delete().eq('id', id);
    onRefresh();
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Quick Add Bar */}
      <form onSubmit={handleAddContact} className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Full Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="number"
          placeholder="Deal Value ($)"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 rounded-lg w-36 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus className="w-4 h-4" /> Add Contact
        </button>
      </form>

      {/* Search & Filter Controls */}
      <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
        >
          <option value="All">All Statuses</option>
          <option value="Lead">Lead</option>
          <option value="Contacted">Contacted</option>
          <option value="Proposal">Proposal</option>
          <option value="Customer">Customer</option>
        </select>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
              <th className="py-3 px-6">Name</th>
              <th className="py-3 px-6">Company</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6">Deal Value</th>
              <th className="py-3 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {filteredContacts.map((contact) => (
              <tr key={contact.id} className="hover:bg-slate-50 transition">
                <td className="py-4 px-6">
                  <div className="font-medium text-slate-900">{contact.full_name}</div>
                  <div className="text-slate-500 text-xs">{contact.email}</div>
                </td>
                <td className="py-4 px-6 text-slate-600">
                  {contact.companies?.name || 'Independent'}
                </td>
                <td className="py-4 px-6">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[contact.status]}`}>
                    {contact.status}
                  </span>
                </td>
                <td className="py-4 px-6 font-medium text-slate-900">
                  ${Number(contact.deal_value).toLocaleString()}
                </td>
                <td className="py-4 px-6 text-right">
                  <button
                    onClick={() => handleDelete(contact.id)}
                    className="text-slate-400 hover:text-red-600 transition"
                    title="Delete Contact"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
