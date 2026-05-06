'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, HelpCircle, User, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'

export function TopNavBar() {
  const pathname = usePathname()

  const navItems = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Leads', href: '/leads' },
    { name: 'Pages', href: '/pages' },
    { name: 'Settings', href: '/settings' },
  ]

  return (
    <nav className="bg-white/80 backdrop-blur-md fixed top-0 w-full z-50 border-b border-slate-200 shadow-sm h-14">
      <div className="flex justify-between items-center h-full px-6 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="text-xl font-bold tracking-tighter text-slate-900">
            yourLead
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "font-inter text-sm font-medium tracking-tight transition-colors cursor-pointer",
                  pathname.startsWith(item.href)
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-slate-500 hover:text-slate-900"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="text-slate-500 hover:bg-slate-100 p-2 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="text-slate-500 hover:bg-slate-100 p-2 rounded-full transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>
          <Link
            href="/builder/new"
            className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Page
          </Link>
          <div className="w-8 h-8 rounded-full border border-slate-200 bg-slate-100 flex items-center justify-center overflow-hidden">
            <User className="w-5 h-5 text-slate-400" />
          </div>
        </div>
      </div>
    </nav>
  )
}
