'use client'

import { PageElement } from '@/types'
import { AlignLeft, AlignCenter, AlignRight, Trash2, Copy, Pipette, Link as LinkIcon, Plus, X, Share2 } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

interface PropertyEditorProps {
  element: PageElement;
  onUpdate: (updates: Partial<PageElement>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

export function PropertyEditor({ element, onUpdate, onDelete, onDuplicate }: PropertyEditorProps) {
  const [activeTab, setActiveTab] = useState<'styling' | 'settings'>('styling')

  const handleStyleChange = (key: string, value: string) => {
    onUpdate({
      styles: {
        ...element.styles,
        [key]: value
      }
    })
  }

  const handleSettingChange = (key: string, value: any) => {
    onUpdate({
      settings: {
        ...element.settings,
        [key]: value
      }
    })
  }

  const socialPlatforms = ['twitter', 'linkedin', 'github', 'facebook', 'instagram', 'youtube']

  return (
    <div className="flex flex-col h-full font-inter">
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('styling')}
          className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors ${
            activeTab === 'styling' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Styling
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-wider transition-colors ${
            activeTab === 'settings' ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Settings
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 pb-20">
        {activeTab === 'styling' ? (
          <>
            {/* Alignment */}
            <div>
              <label className="text-[10px] uppercase text-slate-400 block mb-3 font-bold tracking-wider font-mono-label">Alignment</label>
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

            {/* Appearance */}
            <div className="space-y-4">
              <label className="text-[10px] uppercase text-slate-900 block font-bold tracking-wider font-mono-label">Appearance</label>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase text-slate-400 block mb-1 font-mono-label">Font Size / Width</label>
                  <div className="flex items-center bg-slate-50 rounded border border-slate-200 px-2 py-1">
                    <input
                      type="text"
                      value={element.styles.fontSize?.replace('px', '') || element.styles.borderTopWidth?.replace('px', '') || ''}
                      onChange={(e) => {
                        if (element.type === 'divider') {
                           handleStyleChange('borderTopWidth', `${e.target.value}px`)
                        } else {
                           handleStyleChange('fontSize', `${e.target.value}px`)
                        }
                      }}
                      className="w-full bg-transparent border-none text-[12px] p-0 focus:ring-0 outline-none"
                    />
                    <span className="text-[10px] text-slate-400 font-bold font-mono-label">PX</span>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase text-slate-400 block mb-1 font-mono-label">Radius / Margin</label>
                  <div className="flex items-center bg-slate-50 rounded border border-slate-200 px-2 py-1">
                    <input
                      type="text"
                      value={element.styles.borderRadius?.replace('px', '') || element.styles.marginTop?.replace('px', '') || ''}
                      onChange={(e) => {
                        const val = `${e.target.value}px`
                        handleStyleChange('borderRadius', val)
                        handleStyleChange('marginTop', val)
                        handleStyleChange('marginBottom', val)
                      }}
                      className="w-full bg-transparent border-none text-[12px] p-0 focus:ring-0 outline-none"
                    />
                    <span className="text-[10px] text-slate-400 font-bold font-mono-label">PX</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase text-slate-400 block mb-1 font-mono-label">Color / Background</label>
                <div className="flex items-center gap-2 p-1 bg-slate-50 border border-slate-200 rounded">
                  <div
                    className="w-6 h-6 rounded border border-slate-200"
                    style={{ backgroundColor: element.styles.color || element.styles.backgroundColor || element.styles.borderTopColor || '#000000' }}
                  />
                  <input
                    type="text"
                    value={element.styles.color || element.styles.backgroundColor || element.styles.borderTopColor || '#000000'}
                    onChange={(e) => {
                      const val = e.target.value
                      if (element.type === 'divider') handleStyleChange('borderTopColor', val)
                      else if (['button', 'form', 'section'].includes(element.type)) handleStyleChange('backgroundColor', val)
                      else handleStyleChange('color', val)
                    }}
                    className="text-[12px] text-slate-600 flex-1 bg-transparent border-none p-0 focus:ring-0 outline-none font-mono"
                  />
                  <Pipette className="w-3.5 h-3.5 text-slate-400" />
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Widget Specific Settings */}
            <div className="space-y-6">
              <label className="text-[10px] uppercase text-slate-900 block font-bold tracking-wider font-mono-label">Content & Logic</label>

              {element.type !== 'divider' && element.type !== 'social' && (
                <div>
                  <label className="text-[10px] uppercase text-slate-400 block mb-1 font-mono-label">Content / Label</label>
                  <textarea
                    value={element.content}
                    onChange={(e) => onUpdate({ content: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded text-sm p-2 focus:ring-1 focus:ring-primary outline-none"
                    rows={3}
                  />
                </div>
              )}

              {element.type === 'button' && (
                <div>
                  <label className="text-[10px] uppercase text-slate-400 block mb-1 font-mono-label">Click Action (URL)</label>
                  <div className="flex items-center bg-slate-50 rounded border border-slate-200 px-3 py-2">
                    <LinkIcon className="w-3.5 h-3.5 text-slate-400 mr-2" />
                    <input
                      type="text"
                      value={element.settings?.url || ''}
                      onChange={(e) => handleSettingChange('url', e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-transparent border-none text-[12px] p-0 focus:ring-0 outline-none"
                    />
                  </div>
                </div>
              )}

              {element.type === 'image' && (
                <div>
                  <label className="text-[10px] uppercase text-slate-400 block mb-1 font-mono-label">Image Source</label>
                  <input
                    type="text"
                    value={element.content}
                    onChange={(e) => onUpdate({ content: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded text-sm p-2 text-xs"
                    placeholder="https://image-url.com"
                  />
                </div>
              )}

              {element.type === 'social' && (
                 <div className="space-y-3">
                   <label className="text-[10px] uppercase text-slate-400 block font-bold font-mono-label">Platforms</label>
                   <div className="grid grid-cols-3 gap-2">
                     {socialPlatforms.map(p => (
                       <button
                         key={p}
                         onClick={() => {
                            const current = element.settings?.platforms || []
                            const next = current.includes(p) ? current.filter((x:string) => x !== p) : [...current, p]
                            handleSettingChange('platforms', next)
                         }}
                         className={cn(
                           "py-1.5 rounded border text-[10px] font-bold uppercase transition-all",
                           element.settings?.platforms?.includes(p) ? "bg-primary text-white border-primary" : "bg-white text-slate-400 border-slate-200 hover:bg-slate-50"
                         )}
                       >
                         {p}
                       </button>
                     ))}
                   </div>
                 </div>
              )}

              {element.type === 'form' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] uppercase text-slate-400 block mb-1 font-mono-label">Button Text</label>
                    <input
                      type="text"
                      value={element.settings?.buttonText || ''}
                      onChange={(e) => handleSettingChange('buttonText', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded text-sm p-2"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-slate-400 block font-bold font-mono-label">Fields</label>
                    {(element.settings?.fields || []).map((field: any, index: number) => (
                      <div key={index} className="p-3 bg-slate-50 border border-slate-200 rounded-lg relative group/field">
                        <button
                          onClick={() => {
                            const newFields = element.settings?.fields.filter((_:any, i:number) => i !== index)
                            handleSettingChange('fields', newFields)
                          }}
                          className="absolute -top-2 -right-2 bg-white border border-slate-200 rounded-full p-1 opacity-0 group-hover/field:opacity-100 transition-opacity hover:text-red-500 shadow-sm"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <input
                          className="bg-transparent border-none text-xs font-bold w-full p-0 focus:ring-0 mb-1"
                          value={field.label}
                          onChange={(e) => {
                            const newFields = [...element.settings?.fields]
                            newFields[index].label = e.target.value
                            handleSettingChange('fields', newFields)
                          }}
                        />
                        <input
                          className="bg-transparent border-none text-[10px] text-slate-500 w-full p-0 focus:ring-0"
                          value={field.placeholder}
                          onChange={(e) => {
                            const newFields = [...element.settings?.fields]
                            newFields[index].placeholder = e.target.value
                            handleSettingChange('fields', newFields)
                          }}
                        />
                      </div>
                    ))}
                    <button
                      onClick={() => {
                        const newFields = [...(element.settings?.fields || []), { label: 'New Field', type: 'text', placeholder: 'Enter value' }]
                        handleSettingChange('fields', newFields)
                      }}
                      className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-[10px] font-bold text-slate-400 hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-1 font-mono-label"
                    >
                      <Plus className="w-3 h-3" /> ADD FIELD
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-slate-200 flex justify-between bg-white sticky bottom-0">
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          title="Delete Element"
        >
          <Trash2 className="w-5 h-5" />
        </button>
        <div className="flex gap-2">
          <button
            className="p-2 text-slate-400 hover:text-primary transition-colors"
            title="Duplicate"
            onClick={(e) => {
               e.stopPropagation();
               onDuplicate();
            }}
          >
            <Copy className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
