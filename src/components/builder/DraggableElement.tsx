'use client'

import { useDraggable } from '@dnd-kit/core'
import { cn } from '@/lib/utils'
import React from 'react'

interface DraggableElementProps {
  id: string;
  type: string;
  icon: React.ReactNode;
  label: string;
}

export function DraggableElement({ id, type, icon, label }: DraggableElementProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `toolbox-${type}`,
    data: { type }
  })

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={cn(
        "group flex flex-col items-center justify-center p-3 rounded-xl border border-slate-200 bg-white hover:border-primary hover:text-primary transition-all cursor-grab active:cursor-grabbing",
        isDragging && "opacity-50 z-50 shadow-lg ring-2 ring-primary"
      )}
    >
      <div className="mb-1">{icon}</div>
      <span className="text-[11px] font-medium">{label}</span>
    </div>
  )
}
