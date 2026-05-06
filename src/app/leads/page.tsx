'use client'

import { TopNavBar } from '@/components/layout/TopNavBar'
import { SideNavBar } from '@/components/layout/SideNavBar'
import {
  Download, Plus, Search, SlidersHorizontal, MoreVertical,
  Users, BarChart3, Zap, DollarSign, Brain, TrendingUp,
  ChevronLeft, ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStore } from '@/store/useStore'

export default function LeadsPage() {
  const { leads } = useStore()

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNavBar />
      <div className="flex flex-1">
        <SideNavBar />
        <main className="flex-1 md:pl-64 pt-14">
          <div className="max-w-[1440px] mx-auto p-6 space-y-6">

            {/* Page Header */}
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-on-background font-inter">Leads Management</h1>
                <p className="text-slate-500 text-sm">Monitor and manage all prospects captured across your active landing pages.</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 bg-white border border-slate-200 rounded text-slate-700 font-medium text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors">
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
                <button className="px-4 py-2 bg-primary text-white rounded font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm">
                  <Plus className="w-4 h-4" />
                  Manual Entry
                </button>
              </div>
            </header>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Leads', value: '12,842', trend: '+12%', icon: Users },
                { label: 'Conv. Rate', value: '3.42%', trend: '-0.4%', icon: BarChart3, negative: true },
                { label: 'New Leads Today', value: '148', trend: '+24', icon: Zap },
                { label: 'Avg. Deal Value', value: '$2,450', trend: 'Stable', icon: DollarSign, neutral: true },
              ].map((stat, i) => (
                <div key={i} className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono-label">{stat.label}</span>
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex items-baseline gap-2 font-inter">
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <span className={cn(
                      "text-[10px] font-bold px-1.5 rounded",
                      stat.neutral ? "text-slate-400 bg-slate-50" :
                      stat.negative ? "text-red-600 bg-red-50" : "text-emerald-600 bg-emerald-50"
                    )}>
                      {stat.trend}
                    </span>
                  </div>
                </div>
              ))}
            </section>

            {/* Table Controls & Data Table */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm w-full md:w-80 focus:ring-1 focus:ring-primary focus:bg-white transition-all outline-none"
                      placeholder="Search leads by name, email..."
                      type="text"
                    />
                  </div>
                  <button className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
                    <SlidersHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                  <span className="text-xs font-bold text-slate-500 whitespace-nowrap uppercase mr-2 font-mono-label">Filters:</span>
                  <button className="px-3 py-1 bg-blue-50 text-primary text-xs font-bold rounded-full border border-primary/10 whitespace-nowrap">All Sources</button>
                  <button className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-full border border-slate-200 whitespace-nowrap hover:bg-slate-100">Status: Hot</button>
                  <button className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-full border border-slate-200 whitespace-nowrap hover:bg-slate-100">Date: Last 7d</button>
                  <button className="text-primary text-[11px] font-bold hover:underline px-2">Clear All</button>
                </div>
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto font-inter">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono-label">
                      <th className="px-6 py-4 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                          <input className="rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                          Name
                        </div>
                      </th>
                      <th className="px-6 py-4 border-b border-slate-200">Email Address</th>
                      <th className="px-6 py-4 border-b border-slate-200">Page Source</th>
                      <th className="px-6 py-4 border-b border-slate-200">Date Captured</th>
                      <th className="px-6 py-4 border-b border-slate-200">Status</th>
                      <th className="px-6 py-4 border-b border-slate-200 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <input className="rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                            <div className="flex flex-col">
                              <span className="font-bold text-slate-900 text-sm">{lead.name}</span>
                              <span className="text-[10px] text-slate-400 font-bold uppercase font-mono-label">ID: #{lead.id}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-600 text-sm">{lead.email}</td>
                        <td className="px-6 py-4">
                          <span className="text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                            {lead.pageSource}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">{lead.dateCaptured}</td>
                        <td className="px-6 py-4">
                          <div className={cn(
                            "flex items-center gap-1.5 w-fit px-2 py-1 rounded-full text-[10px] font-bold border",
                            lead.status === 'QUALIFIED' ? "text-emerald-700 bg-emerald-50 border-emerald-100" :
                            lead.status === 'NEW' ? "text-blue-700 bg-blue-50 border-blue-100" :
                            "text-amber-700 bg-amber-50 border-amber-100"
                          )}>
                            <span className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              lead.status === 'QUALIFIED' ? "bg-emerald-500" :
                              lead.status === 'NEW' ? "bg-blue-500" : "bg-amber-500"
                            )}></span>
                            {lead.status}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-slate-300 group-hover:text-slate-600 transition-colors">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="p-4 border-t border-slate-200 flex items-center justify-between bg-slate-50/30 font-inter">
                <span className="text-xs text-slate-500">Showing <span className="font-bold text-slate-900">1-10</span> of 12,842 leads</span>
                <div className="flex gap-1">
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white text-slate-400 disabled:opacity-50" disabled>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs">3</button>
                  <span className="px-2 self-center text-slate-400">...</span>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs">128</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* Lead Analysis AI Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-inter">
              <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold">Capture Performance</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      <span className="text-[10px] text-slate-500 font-bold uppercase font-mono-label">Lead Count</span>
                    </div>
                    <select className="text-[10px] font-bold bg-slate-100 rounded px-2 py-1 outline-none border-none font-mono-label">
                      <option>Last 30 Days</option>
                      <option>Last 90 Days</option>
                    </select>
                  </div>
                </div>
                <div className="h-64 w-full bg-slate-50 rounded-lg overflow-hidden border border-slate-100 flex items-center justify-center">
                  <BarChart3 className="w-12 h-12 text-slate-200" />
                </div>
              </div>
              <div className="bg-indigo-900 rounded-xl p-6 text-white shadow-xl flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-2">Lead Scoring AI</h3>
                  <p className="text-indigo-200 text-sm mb-4">Our predictive model has analyzed 150 new prospects today. 12 leads identified as high-intent.</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg border border-white/5">
                      <div className="flex items-center gap-3">
                        <Brain className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-bold">Predictive Match</span>
                      </div>
                      <span className="text-xs font-mono">98.2%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg border border-white/5">
                      <div className="flex items-center gap-3">
                        <TrendingUp className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold">Velocity Score</span>
                      </div>
                      <span className="text-xs font-mono">High</span>
                    </div>
                  </div>
                </div>
                <button className="mt-6 w-full py-2.5 bg-white text-indigo-900 rounded-lg font-bold text-sm hover:bg-indigo-50 transition-colors">
                  View AI Insights
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
