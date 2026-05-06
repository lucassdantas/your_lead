'use client'

import { TopNavBar } from '@/components/layout/TopNavBar'
import { SideNavBar } from '@/components/layout/SideNavBar'
import { User, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default function AccountSettings() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNavBar />
      <div className="flex flex-1">
        <SideNavBar />
        <main className="flex-1 md:pl-64 pt-14">
          <div className="max-w-[1440px] mx-auto p-6 space-y-6">
            <header>
              <h1 className="text-2xl font-bold text-on-background">Account Settings</h1>
              <p className="text-slate-500 text-sm">Manage your profile and security settings.</p>
            </header>

            <div className="flex flex-col lg:flex-row gap-8">
              <aside className="w-full lg:w-64 space-y-1">
                <Link href="/settings/account" className="flex items-center gap-3 px-4 py-3 bg-white border-r-2 border-primary text-primary font-bold transition-all shadow-sm">
                  <User className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
                </Link>
                <Link href="/settings/billing" className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 transition-all">
                  <Shield className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Billing & Plan</span>
                </Link>
              </aside>

              <div className="flex-1 space-y-6">
                <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                  <h3 className="font-bold mb-6">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Full Name</label>
                      <input className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm" defaultValue="Sarah Jenkins" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Email Address</label>
                      <input className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm" defaultValue="sarah.j@designstudio.io" />
                    </div>
                  </div>
                  <button className="mt-8 px-6 py-2 bg-primary text-white rounded-lg font-bold text-sm hover:opacity-90">
                    Save Changes
                  </button>
                </section>

                <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                  <h3 className="font-bold text-error mb-6">Danger Zone</h3>
                  <p className="text-sm text-slate-500 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                  <button className="px-6 py-2 border border-error text-error rounded-lg font-bold text-sm hover:bg-error/5">
                    Delete Account
                  </button>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
