'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Building2, Plus, Globe, Trash2, Search } from 'lucide-react';

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState('');
  const [website, setWebsite] = useState('');
  const [loading, setLoading] = useState(true);

  async function fetchCompanies() {
    setLoading(true);
    const { data } = await supabase
      .from('companies')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setCompanies(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchCompanies();
  }, []);

  async function handleAddCompany(e) {
    e.preventDefault();
    if (!name) return;

    const { error } = await supabase.from('companies').insert([
      {
        name,
        industry: industry || 'General',
        website: website || null,
      },
    ]);

    if (!error) {
      setName('');
      setIndustry('');
      setWebsite('');
      fetchCompanies();
    }
  }

  async function handleDelete(id) {
    await supabase.from('companies').delete().eq('id', id);
    fetchCompanies();
  }

  const filteredCompanies = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      (c.industry && c.industry.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Companies</h1>
        <p className="text-sm text-slate-500">Manage client organizations and business accounts.</p>
      </div>

      {/* Add Company Form */}
      <form
        onSubmit={handleAddCompany}
        className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-3"
      >
        <input
          type="text"
          placeholder="Company Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 rounded-lg flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="text"
          placeholder="Industry (e.g. Logistics, Tech)"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 rounded-lg flex-1 min-w-[160px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="url"
          placeholder="https://website.com"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-300 rounded-lg flex-1 min-w-[180px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
        >
          <Plus className="w-4 h-4" /> Add Company
        </button>
      </form>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
        <input
          type="text"
          placeholder="Search companies or industries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Companies Grid */}
      {loading ? (
        <p className="text-sm text-slate-500">Loading companies...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div
              key={company.id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900">{company.name}</h2>
                    <span className="text-xs text-slate-500">{company.industry || 'General'}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(company.id)}
                  className="text-slate-400 hover:text-red-600 transition"
                  title="Delete Company"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:underline pt-2 border-t border-slate-100"
                >
                  <Globe className="w-3.5 h-3.5" />
                  {company.website.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

