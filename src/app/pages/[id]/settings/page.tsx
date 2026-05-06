'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { TopNavBar } from '@/components/layout/TopNavBar'
import {
  ArrowLeft, Settings, Search, Globe,
  CheckCircle, Trash2, Mail, Webhook, Plus
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function PageSettings() {
  const params = useParams()
  const router = useRouter()
  const { pages } = useStore()
  const page = pages.find(p => p.id === params.id)

  if (!page) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p>Page not found</p>
        <button onClick={() => router.push('/dashboard')} className="text-primary font-bold">Back to Dashboard</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNavBar />

      <main className="pt-20 pb-12 px-6 max-w-[1440px] mx-auto font-inter">
        <header className="mb-8">
          <div className="flex items-center gap-2 text-slate-500 mb-2">
            <button
              onClick={() => router.back()}
              className="hover:text-primary flex items-center gap-1 transition-colors text-[14px] font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Pages
            </button>
          </div>
          <h1 className="text-3xl font-bold text-on-background">Page Settings</h1>
          <p className="text-slate-500">Manage configuration, SEO, and integrations for "{page.title}"</p>
        </header>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Settings Sidebar */}
          <aside className="w-full md:w-64 flex flex-col gap-1">
            {[
              { label: 'General', icon: Settings, active: true },
              { label: 'SEO & Metadata', icon: Search },
              { label: 'Domains', icon: Globe },
              { label: 'Integrations', icon: Webhook },
            ].map((item) => (
              <button
                key={item.label}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 transition-all duration-200 text-left",
                  item.active
                    ? "bg-white border-r-2 border-primary text-primary font-bold shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider font-mono-label">{item.label}</span>
              </button>
            ))}
          </aside>

          {/* Settings Content */}
          <div className="flex-1 space-y-8">
            <section className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold mb-6 text-on-background">General Configuration</h3>
              <div className="space-y-6 max-w-2xl">
                <div className="grid grid-cols-1 gap-2">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider font-mono-label">Page Name</label>
                  <input
                    className="w-full h-10 px-3 border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary outline-none text-sm"
                    type="text"
                    defaultValue={page.title}
                  />
                  <span className="text-[12px] text-slate-400">This name is used for internal organization only.</span>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider font-mono-label">URL Slug</label>
                  <div className="flex items-center">
                    <span className="bg-slate-50 border border-r-0 border-slate-200 h-10 px-3 flex items-center text-slate-400 rounded-l-lg text-sm">
                      yourlead.io/p/
                    </span>
                    <input
                      className="flex-1 h-10 px-3 border border-slate-200 rounded-r-lg focus:ring-1 focus:ring-primary outline-none text-sm"
                      type="text"
                      defaultValue={page.slug}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
              <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 className="text-lg font-bold text-on-background">SEO & Social Preview</h3>
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[12px] font-bold">Optimized</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="p-6 space-y-6 border-r border-slate-100">
                  <div className="grid grid-cols-1 gap-2">
                    <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider font-mono-label">Meta Title</label>
                    <input
                      className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm"
                      placeholder="The ultimate CRM for growing teams"
                      type="text"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider font-mono-label">Meta Description</label>
                    <textarea
                      className="w-full p-3 border border-slate-200 rounded-lg text-sm"
                      rows={3}
                      defaultValue="Generate more leads with our all-in-one automation platform designed for modern marketing teams."
                    />
                  </div>
                </div>
                <div className="p-6 bg-slate-50">
                  <label className="text-[10px] font-bold uppercase text-slate-500 mb-4 block tracking-wider font-mono-label">Search Result Preview</label>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 space-y-1">
                    <div className="text-[14px] text-slate-500">yourlead.io › {page.slug}</div>
                    <div className="text-[20px] text-primary hover:underline cursor-pointer">The ultimate CRM for growing teams</div>
                    <div className="text-[14px] text-slate-600 line-clamp-2">Generate more leads with our all-in-one automation platform designed for modern marketing teams. Boost your conversion rates today.</div>
                  </div>
                </div>
              </div>
            </section>

            <div className="pt-6 border-t border-slate-200 flex justify-end gap-4">
              <button className="px-6 py-2 border border-slate-200 rounded-lg text-slate-600 font-bold hover:bg-slate-50 transition-colors text-sm">Discard Changes</button>
              <button className="px-8 py-2 bg-primary text-white rounded-lg font-bold shadow-md hover:bg-primary/90 transition-colors text-sm">Save Settings</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
