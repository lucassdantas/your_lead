'use client'

import { TopNavBar } from '@/components/layout/TopNavBar'
import { useStore } from '@/store/useStore'
import { PlusCircle, ArrowRight, Webhook, Edit, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function DashboardPage() {
  const { pages, leads } = useStore()

  return (
    <div className="min-h-screen bg-background">
      <TopNavBar />

      <main className="pt-24 pb-12 px-6 max-w-[1440px] mx-auto">
        {/* Header Section */}
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-on-background mb-2">Welcome back, Sarah</h1>
            <p className="text-slate-500">You have {pages.length} active pages generating leads this week.</p>
          </div>

          <div className="bg-surface-container-low px-4 py-3 rounded-xl border border-outline-variant flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono-label">Total Views</span>
              <span className="text-2xl font-bold">42.8k</span>
            </div>
            <div className="w-[1px] h-8 bg-outline-variant"></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono-label">Conv. Rate</span>
              <span className="text-2xl font-bold">3.4%</span>
            </div>
          </div>
        </header>

        {/* Main Content Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Quick Action Card */}
          <div className="md:col-span-4 lg:col-span-3 bg-primary text-white p-8 rounded-xl flex flex-col justify-between relative overflow-hidden group hover:shadow-lg transition-all">
            <div className="relative z-10">
              <PlusCircle className="w-10 h-10 mb-4" />
              <h2 className="text-xl font-bold mb-2">Build New Landing Page</h2>
              <p className="text-white/80 text-sm mb-6">Launch high-converting pages in minutes with our drag-and-drop editor.</p>
            </div>
            <Link
              href="/builder/new"
              className="bg-white text-primary w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 group-hover:bg-blue-50 transition-colors"
            >
              Start Creating
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="absolute -right-4 -bottom-4 opacity-10 scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-500">
              <Webhook className="w-[120px] h-[120px]" />
            </div>
          </div>

          {/* Page Grid Items */}
          {pages.map((page) => (
            <div key={page.id} className="md:col-span-4 lg:col-span-3 bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-primary/30 transition-all group">
              <div className="h-40 bg-slate-100 relative overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-slate-300">
                  <Webhook className="w-12 h-12" />
                </div>
                <div className={cn(
                  "absolute top-3 left-3 px-2 py-1 rounded text-[10px] font-bold tracking-wider uppercase",
                  page.status === 'Published' ? "bg-emerald-500 text-white" : "bg-slate-400 text-white"
                )}>
                  {page.status}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-sm mb-1 truncate">{page.title}</h3>
                <p className="text-slate-400 text-[10px] font-bold uppercase mb-4">Updated {page.lastUpdated}</p>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <div className="flex gap-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Views</span>
                      <span className="font-bold text-sm">{page.views.toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Leads</span>
                      <span className="font-bold text-sm">{page.leads.toLocaleString()}</span>
                    </div>
                  </div>
                  <Link href={`/builder/${page.id}`} className="text-slate-400 hover:text-primary transition-colors">
                    <Edit className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* Overall Performance Chart Placeholder */}
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-semibold text-sm">Overall Performance</h3>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Last 30 Days</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-[10px] font-bold border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">Daily</button>
                <button className="px-3 py-1 text-[10px] font-bold bg-slate-100 border border-slate-200 rounded-lg">Weekly</button>
              </div>
            </div>

            <div className="flex-grow flex items-end gap-3 h-48 pb-2">
              {[40, 55, 45, 70, 85, 65, 95, 75, 60, 50].map((height, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex-1 rounded-t-lg transition-colors",
                    i === 6 ? "bg-primary/30 hover:bg-primary/40" : "bg-primary/10 hover:bg-primary/20"
                  )}
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-slate-100 mt-4">
              <p className="text-[12px] text-slate-500">Your conversion rate increased by <span className="text-emerald-600 font-bold">12%</span> this month.</p>
              <Link href="#" className="text-primary text-[12px] font-bold flex items-center gap-1 hover:underline">
                View Detailed Stats <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Recent Leads */}
          <div className="md:col-span-4 bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-semibold text-sm mb-4">Recent Leads</h3>
            <div className="space-y-4">
              {leads.map((lead) => (
                <div key={lead.id} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-primary flex items-center justify-center text-[10px] font-bold">
                    {lead.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-grow">
                    <p className="text-[13px] font-medium group-hover:text-primary transition-colors">{lead.name}</p>
                    <p className="text-[11px] text-slate-400">{lead.email}</p>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{lead.dateCaptured.split(' · ')[0]}</span>
                </div>
              ))}
            </div>
            <Link
              href="/leads"
              className="w-full mt-6 py-2 border border-slate-200 rounded-lg text-[12px] font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center"
            >
              See All Leads
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
