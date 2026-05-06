'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor, DragEndEvent } from '@dnd-kit/core'
import { useStore } from '@/store/useStore'
import { DraggableElement } from '@/components/builder/DraggableElement'
import { Canvas } from '@/components/builder/Canvas'
import { PropertyEditor } from '@/components/builder/PropertyEditor'
import { widgetDefinitions, WidgetType } from '@/components/builder/widgets'
import {
  Type, Image as ImageIcon, Layout, FormInput,
  Video, Eye, MousePointer2, Monitor, Tablet, Smartphone,
  Settings as SettingsIcon, Download, ExternalLink, Minus, Share2
} from 'lucide-react'
import { PageElement, Page } from '@/types'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export default function BuilderPage() {
  const params = useParams()
  const router = useRouter()
  const { pages, updatePage, addPage, deleteElement, duplicateElement } = useStore()

  const currentPage = pages.find(p => p.id === params.id)
  const [selectedId, setSelectedId] = useState<string | undefined>()
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (params.id === 'new') {
      const newPage: Page = {
        id: Math.random().toString(36).substring(2, 11),
        title: 'Untitled Page',
        slug: 'untitled-' + Math.random().toString(36).substring(2, 7),
        status: 'Draft',
        lastUpdated: 'Just now',
        views: 0,
        leads: 0,
        elements: []
      }
      addPage(newPage)
      router.replace(`/builder/${newPage.id}`)
    }
  }, [params.id, addPage, router])

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  if (!currentPage && params.id !== 'new') {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-slate-500 font-inter">Page not found</p>
        <button onClick={() => router.push('/dashboard')} className="text-primary font-bold hover:underline font-inter">
          Back to Dashboard
        </button>
      </div>
    )
  }

  if (!currentPage) return null

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event

    if (over && over.id === 'canvas') {
      const type = active.data.current?.type as WidgetType
      const widget = widgetDefinitions[type]

      if (widget) {
        const newElement: PageElement = {
          id: Math.random().toString(36).substring(2, 11),
          type,
          content: widget.defaultContent,
          styles: { ...widget.defaultStyles },
          settings: widget.defaultSettings ? { ...widget.defaultSettings } : undefined
        }

        updatePage(currentPage.id, {
          elements: [...currentPage.elements, newElement]
        })
      }
    }
    setActiveId(null)
  }

  const handleUpdateElement = (updates: Partial<PageElement>) => {
    if (!selectedId) return
    const updatedElements = currentPage.elements.map(el =>
      el.id === selectedId ? { ...el, ...updates } : el
    )
    updatePage(currentPage.id, { elements: updatedElements })
  }

  const handleDeleteElement = () => {
    if (!selectedId) return
    deleteElement(currentPage.id, selectedId)
    setSelectedId(undefined)
  }

  const handleDuplicateElement = () => {
    if (!selectedId) return
    duplicateElement(currentPage.id, selectedId)
  }

  const exportCode = () => {
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${currentPage.title}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; background-color: #ffffff; }
    .container-preview { max-width: 1000px; margin: 0 auto; padding: 48px; }
    .widget-spacing { margin-bottom: 32px; }
  </style>
</head>
<body class="min-h-screen">
  <div class="container-preview">
    ${currentPage.elements.map(el => {
      const styleStr = Object.entries(el.styles)
        .map(([k,v]) => `${k.replace(/[A-Z]/g, m => "-" + m.toLowerCase())}:${v}`)
        .join(';')

      if (el.type === 'text') return `<div class="widget-spacing" style="${styleStr}">${el.content}</div>`
      if (el.type === 'button') return `<div class="widget-spacing" style="text-align:center"><button style="${styleStr}">${el.content}</button></div>`
      if (el.type === 'form') return `
      <div class="widget-spacing" style="${styleStr}">
        <h4 style="font-weight:bold;margin-bottom:16px">${el.content}</h4>
        <input style="width:100%;border:1px solid #e2e8f0;padding:8px;border-radius:8px;margin-bottom:8px" placeholder="Email" />
        <button style="width:100%;background-color:#004ac6;color:white;padding:8px;border-radius:8px;font-weight:bold">Submit</button>
      </div>`
      return `<div class="widget-spacing" style="${styleStr}">${el.type} placeholder</div>`
    }).join('\n    ')}
  </div>
</body>
</html>`
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentPage.slug}.html`
    a.click()
  }

  const selectedElement = currentPage.elements.find(e => e.id === selectedId)

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(e) => setActiveId(e.active.id as string)}
      onDragEnd={handleDragEnd}
    >
      <div className="bg-background h-screen flex flex-col overflow-hidden font-inter" onClick={() => setSelectedId(undefined)}>
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-6 z-50">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold tracking-tighter text-slate-900 cursor-pointer" onClick={() => router.push('/dashboard')}>yourLead</span>
            <div className="h-4 w-px bg-slate-300"></div>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <span className="text-slate-500 hover:text-slate-900 cursor-pointer" onClick={() => router.push('/dashboard')}>Dashboard</span>
              <span className="text-primary border-b-2 border-primary pb-1">Pages</span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation()
                router.push(`/pages/${currentPage.id}/settings`)
              }}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
              title="Page Settings"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                exportCode()
              }}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
              title="Export HTML"
            >
              <Download className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-slate-200 mx-1"></div>
            <Link
              href={`/p/${currentPage.slug}`}
              target="_blank"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-sm font-medium"
            >
              <ExternalLink className="w-4 h-4" /> Live
            </Link>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-sm font-medium">
              Save Draft
            </button>
            <button className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-primary text-white hover:opacity-90 text-sm font-medium">
              Publish
            </button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Left Toolbox */}
          <aside className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col overflow-y-auto p-4 space-y-6">
            <div>
              <h4 className="text-[10px] font-bold uppercase text-slate-400 mb-3 tracking-widest font-mono-label">Elements</h4>
              <div className="grid grid-cols-2 gap-2">
                <DraggableElement id="text" type="text" label="Text" icon={<Type className="w-5 h-5" />} />
                <DraggableElement id="image" type="image" label="Image" icon={<ImageIcon className="w-5 h-5" />} />
                <DraggableElement id="button" type="button" label="Button" icon={<MousePointer2 className="w-5 h-5" />} />
                <DraggableElement id="divider" type="divider" label="Divider" icon={<Minus className="w-5 h-5" />} />
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold uppercase text-slate-400 mb-3 tracking-widest font-mono-label">Interactive</h4>
              <div className="grid grid-cols-2 gap-2">
                <DraggableElement id="form" type="form" label="Form" icon={<FormInput className="w-5 h-5" />} />
                <DraggableElement id="video" type="video" label="Video" icon={<Video className="w-5 h-5" />} />
                <DraggableElement id="social" type="social" label="Social" icon={<Share2 className="w-5 h-5" />} />
                <DraggableElement id="section" type="section" label="Section" icon={<Layout className="w-5 h-5" />} />
              </div>
            </div>
          </aside>

          {/* Canvas */}
          <section className="flex-1 bg-slate-100 overflow-y-auto p-12 flex flex-col items-center">
             <Canvas elements={currentPage.elements} onSelect={setSelectedId} selectedId={selectedId} />
          </section>

          {/* Right Sidebar */}
          <aside className="w-64 border-l border-slate-200 bg-white flex flex-col">
            {selectedElement ? (
              <PropertyEditor
                element={selectedElement}
                onUpdate={handleUpdateElement}
                onDelete={handleDeleteElement}
                onDuplicate={handleDuplicateElement}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-4">
                <MousePointer2 className="w-8 h-8 mb-2 opacity-20" />
                <p className="text-xs font-inter">Select an element on the canvas to edit its properties.</p>
              </div>
            )}
          </aside>
        </div>

        {/* Viewport Floating */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white border border-slate-200 shadow-xl rounded-2xl flex items-center gap-1 p-1 z-50">
           <div className="px-3 py-1.5 flex items-center gap-2 border-r border-slate-100">
             <Monitor className="w-4 h-4 text-primary" />
             <span className="text-[12px] font-medium">1024px</span>
           </div>
           <div className="flex gap-1 p-1">
             <button className="p-1.5 rounded-lg bg-slate-100 text-slate-600">
               <Tablet className="w-4 h-4" />
             </button>
             <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400">
               <Smartphone className="w-4 h-4" />
             </button>
           </div>
           <div className="h-6 w-px bg-slate-200 mx-2"></div>
           <div className="flex gap-2 pr-3 items-center">
              <span className="text-[12px] font-medium text-slate-600">85%</span>
           </div>
        </div>

        <DragOverlay>
          {activeId ? (
            <div className="bg-white border-2 border-primary rounded-xl p-3 shadow-2xl flex flex-col items-center gap-1">
               <span className="text-[11px] font-medium text-primary uppercase font-bold tracking-tighter">Adding...</span>
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  )
}
