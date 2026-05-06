import { PageElement } from '@/types'
import { Type, Image as ImageIcon, MousePointer2, FormInput, Video, Layout } from 'lucide-react'

export type WidgetType = 'text' | 'image' | 'button' | 'form' | 'video' | 'section'

export interface WidgetDefinition {
  type: WidgetType;
  label: string;
  icon: React.ElementType;
  defaultContent: string;
  defaultStyles: Record<string, any>;
  render: (element: PageElement) => React.ReactNode;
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
      cursor: 'pointer'
    },
    render: (el) => <button style={el.styles}>{el.content}</button>
  },
  image: {
    type: 'image',
    label: 'Image',
    icon: ImageIcon,
    defaultContent: '',
    defaultStyles: { padding: '10px' },
    render: (el) => (
      <div className="bg-slate-100 aspect-video flex items-center justify-center text-slate-400 border border-dashed border-slate-300 rounded-lg">
        {el.content || 'Image Placeholder'}
      </div>
    )
  },
  form: {
    type: 'form',
    label: 'Form',
    icon: FormInput,
    defaultContent: 'Contact Us',
    defaultStyles: { padding: '24px', backgroundColor: '#f8f9ff', borderRadius: '12px', border: '1px solid #e2e8f0' },
    render: (el) => (
      <div style={el.styles} className="space-y-4">
        <h4 className="font-bold text-slate-900">{el.content}</h4>
        <div className="space-y-2">
          <input className="w-full border border-slate-200 p-2 rounded-lg text-sm bg-white" placeholder="Name" disabled />
          <input className="w-full border border-slate-200 p-2 rounded-lg text-sm bg-white" placeholder="Email" disabled />
        </div>
        <button className="w-full bg-primary text-white p-2 rounded-lg text-sm font-bold">Submit</button>
      </div>
    )
  },
  video: {
    type: 'video',
    label: 'Video',
    icon: Video,
    defaultContent: '',
    defaultStyles: { padding: '10px' },
    render: (el) => (
      <div className="bg-slate-900 aspect-video flex items-center justify-center text-white rounded-lg overflow-hidden">
        <Video className="w-12 h-12 opacity-50" />
      </div>
    )
  },
  section: {
    type: 'section',
    label: 'Section',
    icon: Layout,
    defaultContent: '',
    defaultStyles: { padding: '40px', backgroundColor: '#ffffff', minHeight: '100px', border: '1px dashed #cbd5e1' },
    render: (el) => <div style={el.styles}>{el.content || 'Section Container'}</div>
  }
}
