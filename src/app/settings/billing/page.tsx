'use client'

import { TopNavBar } from '@/components/layout/TopNavBar'
import { SideNavBar } from '@/components/layout/SideNavBar'
import { Crown, Check, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default function BillingSettings() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNavBar />
      <div className="flex flex-1">
        <SideNavBar />
        <main className="flex-1 md:pl-64 pt-14">
          <div className="max-w-[1440px] mx-auto p-6 space-y-6">
            <header>
              <h1 className="text-2xl font-bold text-on-background">Billing & Plan</h1>
              <p className="text-slate-500 text-sm">Manage your subscription and payment methods.</p>
            </header>

            <div className="flex flex-col lg:flex-row gap-8">
              <aside className="w-full lg:w-64 space-y-1">
                <Link href="/settings/account" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 transition-all">
                  <Zap className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
                </Link>
                <Link href="/settings/billing" className="flex items-center gap-3 px-4 py-3 bg-white border-r-2 border-primary text-primary font-bold transition-all shadow-sm">
                  <Crown className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Billing & Plan</span>
                </Link>
              </aside>

              <div className="flex-1 space-y-6">
                <section className="bg-primary text-white rounded-xl p-8 shadow-xl relative overflow-hidden">
                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest bg-white/20 px-2 py-1 rounded">Current Plan</span>
                      <h2 className="text-3xl font-bold mt-2">Pro Workspace</h2>
                      <p className="text-white/80 mt-1">Next billing date: June 12, 2024 ($29.00/mo)</p>
                    </div>
                    <button className="bg-white text-primary px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-slate-100 transition-colors">
                      Manage Subscription
                    </button>
                  </div>
                  <Crown className="absolute -right-8 -bottom-8 w-48 h-48 opacity-10 rotate-12" />
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                    <h3 className="font-bold mb-4">Plan Features</h3>
                    <ul className="space-y-3">
                      {[
                        'Unlimited Landing Pages',
                        'Custom Domain Support',
                        'Advanced Analytics',
                        'Lead Scoring AI',
                        'Priority Support',
                      ].map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                          <Check className="w-4 h-4 text-emerald-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                    <h3 className="font-bold mb-4">Payment Method</h3>
                    <div className="flex items-center gap-4 p-4 border border-slate-100 rounded-lg bg-slate-50">
                      <div className="w-12 h-8 bg-white border border-slate-200 rounded flex items-center justify-center font-bold text-blue-600 italic">VISA</div>
                      <div className="flex-1">
                        <p className="text-sm font-bold">•••• •••• •••• 4242</p>
                        <p className="text-xs text-slate-500">Expires 12/26</p>
                      </div>
                      <button className="text-primary text-xs font-bold hover:underline">Edit</button>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
