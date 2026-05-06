'use client'

import { useDroppable } from '@dnd-kit/core'
import { PageElement } from '@/types'
import { cn } from '@/lib/utils'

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
      className={cn(
        "w-full max-w-[1000px] h-fit min-h-[1200px] bg-white shadow-2xl relative transition-all p-12 space-y-8",
        isOver && "ring-2 ring-primary ring-inset"
      )}
    >
      {elements.map((el) => (
        <div
          key={el.id}
          onClick={() => onSelect(el.id)}
          style={el.styles}
          className={cn(
            "relative group cursor-pointer outline-none transition-all",
            selectedId === el.id ? "ring-2 ring-primary" : "hover:ring-1 hover:ring-primary/50"
          )}
        >
          {el.type === 'text' && (
            <div className="whitespace-pre-wrap">{el.content}</div>
          )}
          {el.type === 'button' && (
            <button style={el.styles} className="w-full h-full">
              {el.content}
            </button>
          )}
          {el.type === 'image' && (
            <div className="bg-slate-100 aspect-video flex items-center justify-center text-slate-400 border border-dashed border-slate-300">
              Image Placeholder
            </div>
          )}
        </div>
      ))}

      {elements.length === 0 && !isOver && (
        <div className="absolute inset-0 flex items-center justify-center text-slate-400 pointer-events-none">
          Drag elements here to start building your page
        </div>
      )}
    </div>
  )
}
