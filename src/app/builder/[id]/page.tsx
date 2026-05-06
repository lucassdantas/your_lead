'use client'

import React, { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor, DragEndEvent } from '@dnd-kit/core'
import { useStore } from '@/store/useStore'
import { DraggableElement } from '@/components/builder/DraggableElement'
import { Canvas } from '@/components/builder/Canvas'
import { PropertyEditor } from '@/components/builder/PropertyEditor'
import {
  Type, Image as ImageIcon, Layout, FormInput,
  Video, Eye, MousePointer2, Monitor, Tablet, Smartphone
} from 'lucide-react'
import { PageElement } from '@/types'

export default function BuilderPage() {
  const params = useParams()
  const router = useRouter()
  const { pages, updatePage } = useStore()
  const [page, setPage] = useState(pages.find(p => p.id === params.id) || pages[0])
  const [selectedId, setSelectedId] = useState<string | undefined>()
  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { over, active } = event

    if (over && over.id === 'canvas') {
      const type = active.data.current?.type
      const newElement: PageElement = {
        id: Math.random().toString(36).substr(2, 9),
        type,
        content: type === 'text' ? 'New Text Element' :
                 type === 'button' ? 'Click Me' : '',
        styles: type === 'text' ? { fontSize: '24px', color: '#0B1C30', padding: '10px' } :
                type === 'button' ? { backgroundColor: '#004ac6', color: '#FFFFFF', padding: '12px 24px', borderRadius: '8px' } : { padding: '10px' }
      }

      const updatedPage = { ...page, elements: [...page.elements, newElement] }
      setPage(updatedPage)
      updatePage(page.id, updatedPage)
    }
    setActiveId(null)
  }

  const handleUpdateElement = (updates: Partial<PageElement>) => {
    if (!selectedId) return
    const updatedElements = page.elements.map(el =>
      el.id === selectedId ? { ...el, ...updates } : el
    )
    const updatedPage = { ...page, elements: updatedElements }
    setPage(updatedPage)
    updatePage(page.id, updatedPage)
  }

  const handleDeleteElement = () => {
    if (!selectedId) return
    const updatedElements = page.elements.filter(el => el.id !== selectedId)
    const updatedPage = { ...page, elements: updatedElements }
    setPage(updatedPage)
    updatePage(page.id, updatedPage)
    setSelectedId(undefined)
  }

  const selectedElement = page.elements.find(e => e.id === selectedId)

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(e) => setActiveId(e.active.id as string)}
      onDragEnd={handleDragEnd}
    >
      <div className="bg-background h-screen flex flex-col overflow-hidden font-inter">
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
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-sm font-medium">
              <Eye className="w-4 h-4" /> Preview
            </button>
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
              <h4 className="text-[10px] font-bold uppercase text-slate-400 mb-3 tracking-widest font-mono-label">Editor Toolbox</h4>
              <div className="grid grid-cols-2 gap-2">
                <DraggableElement id="text" type="text" label="Text" icon={<Type className="w-5 h-5" />} />
                <DraggableElement id="image" type="image" label="Image" icon={<ImageIcon className="w-5 h-5" />} />
                <DraggableElement id="button" type="button" label="Button" icon={<MousePointer2 className="w-5 h-5" />} />
                <DraggableElement id="form" type="form" label="Form" icon={<FormInput className="w-5 h-5" />} />
                <DraggableElement id="video" type="video" label="Video" icon={<Video className="w-5 h-5" />} />
                <DraggableElement id="section" type="section" label="Section" icon={<Layout className="w-5 h-5" />} />
              </div>
            </div>
          </aside>

          {/* Canvas */}
          <section className="flex-1 bg-slate-100 overflow-y-auto p-12 flex flex-col items-center">
             <Canvas elements={page.elements} onSelect={setSelectedId} selectedId={selectedId} />
          </section>

          {/* Right Sidebar */}
          <aside className="w-64 border-l border-slate-200 bg-white flex flex-col">
            <div className="flex border-b border-slate-200">
              <button className="flex-1 py-3 text-[10px] font-bold uppercase text-primary border-b-2 border-primary bg-primary/5">Styling</button>
              <button className="flex-1 py-3 text-[10px] font-bold uppercase text-slate-500 hover:text-slate-900">Settings</button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {selectedElement ? (
                <PropertyEditor
                  element={selectedElement}
                  onUpdate={handleUpdateElement}
                  onDelete={handleDeleteElement}
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-4">
                  <MousePointer2 className="w-8 h-8 mb-2 opacity-20" />
                  <p className="text-xs">Select an element on the canvas to edit its properties.</p>
                </div>
              )}
            </div>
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
               <span className="text-[11px] font-medium text-primary">Adding Element...</span>
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  )
}
