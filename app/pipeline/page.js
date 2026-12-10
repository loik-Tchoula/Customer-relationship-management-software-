'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { ArrowRight, ArrowLeft, DollarSign } from 'lucide-react';

const STAGES = ['Lead', 'Contacted', 'Proposal', 'Customer'];

const stageHeaderColors = {
  Lead: 'border-t-slate-400',
  Contacted: 'border-t-blue-500',
  Proposal: 'border-t-amber-500',
  Customer: 'border-t-emerald-500',
};

export default function PipelinePage() {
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

  async function moveStage(contactId, newStatus) {
    // Optimistic UI update
    setContacts((prev) =>
      prev.map((c) => (c.id === contactId ? { ...c, status: newStatus } : c))
    );

    const { error } = await supabase
      .from('contacts')
      .update({ status: newStatus })
      .eq('id', contactId);

    if (error) fetchContacts(); // Revert on failure
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Sales Pipeline</h1>
        <p className="text-sm text-slate-500">Move deals across stages to update your live forecast.</p>
      </div>

      {loading ? (
        <div className="text-sm text-slate-500">Loading pipeline...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAGES.map((stage, stageIndex) => {
            const stageDeals = contacts.filter((c) => c.status === stage);
            const stageTotal = stageDeals.reduce((sum, c) => sum + Number(c.deal_value || 0), 0);

            return (
              <div
                key={stage}
                className={`bg-slate-50 rounded-xl border border-slate-200 border-t-4 ${stageHeaderColors[stage]} flex flex-col min-h-[500px]`}
              >
                {/* Column Header */}
                <div className="p-4 border-b border-slate-200 bg-white rounded-t-lg">
                  <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-slate-800">{stage}</h2>
                    <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                      {stageDeals.length}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 mt-1">
                    ${stageTotal.toLocaleString()}
                  </p>
                </div>

                {/* Deal Cards */}
                <div className="p-3 space-y-3 flex-1">
                  {stageDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow transition space-y-3"
                    >
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{deal.full_name}</p>
                        <p className="text-xs text-slate-500">
                          {deal.companies?.name || 'Independent'}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="inline-flex items-center text-xs font-semibold text-slate-700">
                          <DollarSign className="w-3.5 h-3.5 text-emerald-600 mr-0.5" />
                          {Number(deal.deal_value).toLocaleString()}
                        </span>

                        {/* Stage Move Controls */}
                        <div className="flex items-center gap-1">
                          {stageIndex > 0 && (
                            <button
                              onClick={() => moveStage(deal.id, STAGES[stageIndex - 1])}
                              className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                              title={`Move back to ${STAGES[stageIndex - 1]}`}
                            >
                              <ArrowLeft className="w-4 h-4" />
                            </button>
                          )}
                          {stageIndex < STAGES.length - 1 && (
                            <button
                              onClick={() => moveStage(deal.id, STAGES[stageIndex + 1])}
                              className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                              title={`Advance to ${STAGES[stageIndex + 1]}`}
                            >
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

