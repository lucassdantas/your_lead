import { PageElement } from '@/types'
import { Type, Image as ImageIcon, MousePointer2, FormInput, Video, Layout, Minus, Share2, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export type WidgetType = 'text' | 'image' | 'button' | 'form' | 'video' | 'section' | 'divider' | 'social'

export interface WidgetDefinition {
  type: WidgetType;
  label: string;
  icon: React.ElementType;
  defaultContent: string;
  defaultStyles: Record<string, any>;
  defaultSettings?: Record<string, any>;
  render: (element: PageElement, isLive?: boolean) => React.ReactNode;
}

export const widgetDefinitions: Record<WidgetType, WidgetDefinition> = {
  text: {
    type: 'text',
    label: 'Text',
    icon: Type,
    defaultContent: 'New Text Element',
    defaultStyles: { fontSize: '24px', color: '#0B1C30', padding: '10px', textAlign: 'left' },
    render: (el) => <div style={el.styles}>{el.content}</div>
  },
  button: {
    type: 'button',
    label: 'Button',
    icon: MousePointer2,
    defaultContent: 'Click Me',
    defaultStyles: {
      backgroundColor: '#004ac6',
      color: '#FFFFFF',
      padding: '12px 24px',
      borderRadius: '8px',
      display: 'inline-block',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '600',
      textAlign: 'center'
    },
    defaultSettings: { url: '#' },
    render: (el, isLive) => (
      <div style={{ textAlign: el.styles.textAlign as any }}>
        <button
          style={el.styles}
          onClick={() => {
            if (isLive && el.settings?.url) {
              window.location.href = el.settings.url
            }
          }}
        >
          {el.content}
        </button>
      </div>
    )
  },
  image: {
    type: 'image',
    label: 'Image',
    icon: ImageIcon,
    defaultContent: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    defaultStyles: { padding: '10px', borderRadius: '12px', width: '100%', height: 'auto', textAlign: 'center' },
    render: (el) => (
      <div style={{ textAlign: el.styles.textAlign as any, padding: el.styles.padding }}>
        {el.content ? (
          <img
            src={el.content}
            alt="Widget"
            style={{ borderRadius: el.styles.borderRadius, width: '100%', height: 'auto' }}
          />
        ) : (
          <div className="bg-slate-100 aspect-video flex items-center justify-center text-slate-400 border border-dashed border-slate-300 rounded-lg">
            Image Placeholder
          </div>
        )}
      </div>
    )
  },
  form: {
    type: 'form',
    label: 'Form',
    icon: FormInput,
    defaultContent: 'Join our newsletter',
    defaultStyles: { padding: '24px', backgroundColor: '#f8f9ff', borderRadius: '12px', border: '1px solid #e2e8f0', color: '#0B1C30' },
    defaultSettings: {
      buttonText: 'Subscribe',
      fields: [{ label: 'Email', type: 'email', placeholder: 'your@email.com' }],
      successMessage: 'Thanks for subscribing!'
    },
    render: (el, isLive) => (
      <div style={el.styles} className="space-y-4">
        <h4 className="font-bold">{el.content}</h4>
        <form className="space-y-3" onSubmit={(e) => {
          e.preventDefault()
          if (isLive) alert(el.settings?.successMessage || 'Form submitted!')
        }}>
          {(el.settings?.fields || []).map((f: any, i: number) => (
            <div key={i}>
              <label className="text-xs font-medium opacity-70 mb-1 block">{f.label}</label>
              <input
                className="w-full border border-slate-200 p-2 rounded-lg text-sm bg-white text-on-background"
                placeholder={f.placeholder}
                type={f.type}
                required={isLive}
              />
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-primary text-white p-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity"
            style={{ backgroundColor: el.styles.backgroundColor === '#ffffff' ? '#004ac6' : undefined }}
          >
            {el.settings?.buttonText || 'Submit'}
          </button>
        </form>
      </div>
    )
  },
  video: {
    type: 'video',
    label: 'Video',
    icon: Video,
    defaultContent: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    defaultStyles: { padding: '10px' },
    render: (el) => (
      <div className="aspect-video bg-slate-900 flex items-center justify-center text-white rounded-lg overflow-hidden relative">
        <iframe
          src={el.content}
          className="absolute inset-0 w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      </div>
    )
  },
  section: {
    type: 'section',
    label: 'Section',
    icon: Layout,
    defaultContent: '',
    defaultStyles: { padding: '40px', backgroundColor: '#ffffff', minHeight: '100px' },
    render: (el) => <div style={el.styles}>{el.content || 'Section Container'}</div>
  },
  divider: {
    type: 'divider',
    label: 'Divider',
    icon: Minus,
    defaultContent: '',
    defaultStyles: { padding: '20px 0', borderTop: '1px solid #e2e8f0', width: '100%' },
    render: (el) => <div style={el.styles} />
  },
  social: {
    type: 'social',
    label: 'Social',
    icon: Share2,
    defaultContent: '',
    defaultStyles: { padding: '10px', display: 'flex', gap: '16px', justifyContent: 'center' },
    defaultSettings: {
      platforms: ['twitter', 'linkedin', 'github']
    },
    render: (el) => (
      <div style={el.styles}>
        {(el.settings?.platforms || []).map((p: string) => (
          <div key={p} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors cursor-pointer">
             <Share2 className="w-5 h-5" />
          </div>
        ))}
      </div>
    )
  }
}
