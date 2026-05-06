'use client'

import { useParams } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { cn } from '@/lib/utils'
import { widgetDefinitions } from '@/components/builder/widgets'

export default function PublicPage() {
  const params = useParams()
  const { pages } = useStore()
  const page = pages.find(p => p.slug === params.slug)

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white font-inter">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">404</h1>
          <p className="text-slate-500">Page not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white font-inter">
      <div className="max-w-[1000px] mx-auto p-12 space-y-8">
        {page.elements.map((el) => {
           const widget = widgetDefinitions[el.type as keyof typeof widgetDefinitions]
           return (
             <div key={el.id}>
               {widget ? widget.render(el, true) : <div>Unknown widget</div>}
             </div>
           )
        })}
      </div>
    </div>
  )
}
