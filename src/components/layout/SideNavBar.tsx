'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, Webhook, Settings, HelpCircle, BookOpen, Crown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function SideNavBar() {
  const pathname = usePathname()

  const menuItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Leads', href: '/leads', icon: Users },
    { name: 'Page Builder', href: '/builder', icon: Webhook },
    { name: 'Account', href: '/settings', icon: Settings },
  ]

  return (
    <aside className="fixed left-0 top-14 h-[calc(100vh-3.5rem)] w-64 border-r border-slate-200 bg-slate-50 hidden md:flex flex-col">
      <div className="flex flex-col gap-1 py-4 flex-grow">
        <div className="px-6 mb-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white">
            <Webhook className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-inter text-[12px] font-mono tracking-wide uppercase text-slate-900 font-bold">Project Workspace</span>
            <span className="text-[10px] text-primary font-bold uppercase">Pro Plan</span>
          </div>
        </div>

        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 transition-all duration-200",
              pathname.startsWith(item.href)
                ? "bg-white text-primary border-r-2 border-primary font-bold shadow-sm"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-inter text-[12px] font-mono tracking-wide uppercase">{item.name}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto border-t border-slate-200 p-4">
        <div className="bg-primary rounded-lg p-4 text-white mb-4 shadow-md">
          <p className="text-xs font-bold mb-1 uppercase">Unlimited Access</p>
          <p className="text-[11px] opacity-80 mb-3 leading-tight">Scale your lead generation with advanced analytics.</p>
          <button className="w-full bg-white text-primary text-xs font-bold py-2 rounded transition-transform active:scale-95">
            Upgrade Plan
          </button>
        </div>
        <div className="flex flex-col gap-1">
          <Link href="#" className="flex items-center gap-3 px-2 py-2 text-slate-600 hover:text-slate-900 transition-colors">
            <HelpCircle className="w-4 h-4" />
            <span className="font-inter text-[11px] font-mono tracking-wide uppercase">Support</span>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-2 py-2 text-slate-600 hover:text-slate-900 transition-colors">
            <BookOpen className="w-4 h-4" />
            <span className="font-inter text-[11px] font-mono tracking-wide uppercase">Documentation</span>
          </Link>
        </div>
      </div>
    </aside>
  )
}
