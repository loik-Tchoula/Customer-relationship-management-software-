'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ContactsTable from '@/components/ContactsTable';

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchContacts() {
    setLoading(true);
    const { data } = await supabase
      .from('contacts')
      .select('*, companies(name)')
      .order('created_at', { ascending: false });
    if (data) setContacts(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Contacts</h1>
        <p className="text-sm text-slate-500">
          Search, filter, add, and manage all leads and customer contacts.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading contacts...</p>
      ) : (
        <ContactsTable initialContacts={contacts} onRefresh={fetchContacts} />
      )}
    </div>
  );
}

