'use client'

import { PageElement } from '@/types'
import { AlignLeft, AlignCenter, AlignRight, Trash2, Copy, Pipette } from 'lucide-react'

interface PropertyEditorProps {
  element: PageElement;
  onUpdate: (updates: Partial<PageElement>) => void;
  onDelete: () => void;
}

export function PropertyEditor({ element, onUpdate, onDelete }: PropertyEditorProps) {
  const handleStyleChange = (key: string, value: string) => {
    onUpdate({
      styles: {
        ...element.styles,
        [key]: value
      }
    })
  }

  return (
    <div className="space-y-8">
      {/* Alignment */}
      <div>
        <label className="text-[10px] uppercase text-slate-400 block mb-3 font-bold tracking-wider">Alignment</label>
        <div className="flex gap-2">
          {[
            { value: 'left', icon: AlignLeft },
            { value: 'center', icon: AlignCenter },
            { value: 'right', icon: AlignRight },
          ].map((align) => (
            <button
              key={align.value}
              onClick={() => handleStyleChange('textAlign', align.value)}
              className={`p-2 rounded flex-1 flex justify-center transition-colors ${
                element.styles.textAlign === align.value ? 'bg-primary text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              <align.icon className="w-4 h-4" />
            </button>
          ))}
        </div>
      </div>

      {/* Typography / Content */}
      <div className="space-y-4">
        <label className="text-[10px] uppercase text-slate-900 block font-bold tracking-wider">Typography</label>

        {element.type === 'text' && (
          <div>
            <label className="text-[10px] uppercase text-slate-400 block mb-1">Content</label>
            <textarea
              value={element.content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded text-sm p-2 focus:ring-1 focus:ring-primary outline-none"
              rows={3}
            />
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] uppercase text-slate-400 block mb-1">Font Size</label>
            <div className="flex items-center bg-slate-50 rounded border border-slate-200 px-2 py-1">
              <input
                type="text"
                value={element.styles.fontSize?.replace('px', '') || ''}
                onChange={(e) => handleStyleChange('fontSize', `${e.target.value}px`)}
                className="w-full bg-transparent border-none text-[12px] p-0 focus:ring-0 outline-none"
              />
              <span className="text-[10px] text-slate-400 font-bold">PX</span>
            </div>
          </div>
          <div>
            <label className="text-[10px] uppercase text-slate-400 block mb-1">Weight</label>
            <select
              value={element.styles.fontWeight || '400'}
              onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
              className="w-full bg-slate-50 border-slate-200 border rounded text-[12px] py-1 focus:ring-1 focus:ring-primary outline-none"
            >
              <option value="400">Regular</option>
              <option value="500">Medium</option>
              <option value="600">Semi-Bold</option>
              <option value="700">Bold</option>
            </select>
          </div>
        </div>

        {/* Hexadecimal Color Picker as requested */}
        <div>
          <label className="text-[10px] uppercase text-slate-400 block mb-1">Text Color</label>
          <div className="flex items-center gap-2 p-1 bg-slate-50 border border-slate-200 rounded">
            <div
              className="w-6 h-6 rounded border border-slate-200"
              style={{ backgroundColor: element.styles.color || '#000000' }}
            />
            <input
              type="text"
              value={element.styles.color || '#000000'}
              onChange={(e) => handleStyleChange('color', e.target.value)}
              className="text-[12px] text-slate-600 flex-1 bg-transparent border-none p-0 focus:ring-0 outline-none font-mono"
            />
            <Pipette className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>

        {element.type === 'button' && (
           <div>
            <label className="text-[10px] uppercase text-slate-400 block mb-1">Background Color</label>
            <div className="flex items-center gap-2 p-1 bg-slate-50 border border-slate-200 rounded">
              <div
                className="w-6 h-6 rounded border border-slate-200"
                style={{ backgroundColor: element.styles.backgroundColor || '#004ac6' }}
              />
              <input
                type="text"
                value={element.styles.backgroundColor || '#004ac6'}
                onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                className="text-[12px] text-slate-600 flex-1 bg-transparent border-none p-0 focus:ring-0 outline-none font-mono"
              />
              <Pipette className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="pt-6 border-t border-slate-100 flex justify-between">
        <button
          onClick={onDelete}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
        >
          <Trash2 className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <Copy className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
