'use client'

import { useParams } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { cn } from '@/lib/utils'

export default function PublicPage() {
  const params = useParams()
  const { pages } = useStore()
  const page = pages.find(p => p.slug === params.slug)

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">404</h1>
          <p className="text-slate-500">Page not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {page.elements.map((el) => (
        <div
          key={el.id}
          style={el.styles}
          className="w-full"
        >
          {el.type === 'text' && (
            <div className="whitespace-pre-wrap">{el.content}</div>
          )}
          {el.type === 'button' && (
            <button
              className="transition-opacity hover:opacity-90"
              style={el.styles}
            >
              {el.content}
            </button>
          )}
          {el.type === 'image' && (
             <div className="bg-slate-100 aspect-video flex items-center justify-center text-slate-400">
               Image Placeholder
             </div>
          )}
        </div>
      ))}
    </div>
  )
}
