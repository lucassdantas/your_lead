'use client'

import { useDroppable } from '@dnd-kit/core'
import { PageElement } from '@/types'
import { cn } from '@/lib/utils'
import { widgetDefinitions } from './widgets'

interface CanvasProps {
  elements: PageElement[];
  onSelect: (id: string) => void;
  selectedId?: string;
}

export function Canvas({ elements, onSelect, selectedId }: CanvasProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas',
  })

  return (
    <div
      ref={setNodeRef}
      id="canvas"
      className={cn(
        "w-full max-w-[1000px] h-fit min-h-[1200px] bg-white shadow-2xl relative transition-all p-12 space-y-4",
        isOver && "ring-2 ring-primary ring-inset"
      )}
    >
      {elements.map((el) => {
        const widget = widgetDefinitions[el.type as keyof typeof widgetDefinitions]
        return (
          <div
            key={el.id}
            data-element-id={el.id}
            onClick={(e) => {
              e.stopPropagation()
              onSelect(el.id)
            }}
            className={cn(
              "relative group cursor-pointer outline-none transition-all rounded-lg",
              selectedId === el.id ? "ring-2 ring-primary" : "hover:ring-1 hover:ring-primary/50"
            )}
          >
            {widget ? widget.render(el, false) : <div>Unknown widget: {el.type}</div>}
          </div>
        )
      })}

      {elements.length === 0 && !isOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 pointer-events-none gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200">
             <div className="w-8 h-8 rounded bg-slate-200 animate-pulse" />
          </div>
          <p className="text-sm font-medium">Drag elements here to start building your page</p>
        </div>
      )}
    </div>
  )
}
