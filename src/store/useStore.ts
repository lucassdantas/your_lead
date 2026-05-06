import { create } from 'zustand';
import { Page, Lead, PageElement } from '../types';

interface AppState {
  pages: Page[];
  leads: Lead[];
  addPage: (page: Page) => void;
  updatePage: (id: string, updates: Partial<Page>) => void;
  deletePage: (id: string) => void;
  addLead: (lead: Lead) => void;
  updateElement: (pageId: string, elementId: string, updates: Partial<PageElement>) => void;
  deleteElement: (pageId: string, elementId: string) => void;
  duplicateElement: (pageId: string, elementId: string) => void;
}

export const useStore = create<AppState>((set) => ({
  pages: [
    {
      id: '1',
      title: 'SaaS Product Launch v2',
      slug: 'saas-product-launch-v2',
      status: 'Published',
      lastUpdated: '2h ago',
      views: 12402,
      leads: 482,
      elements: [
        {
          id: 'e1',
          type: 'text',
          content: 'Revolutionize your lead capture experience.',
          styles: { fontSize: '48px', fontWeight: '700', textAlign: 'center', color: '#0B1C30' }
        },
        {
          id: 'e2',
          type: 'text',
          content: 'Create high-converting landing pages in minutes with our advanced visual builder and real-time analytics.',
          styles: { fontSize: '18px', fontWeight: '400', textAlign: 'center', color: '#565E74' }
        },
        {
          id: 'e3',
          type: 'button',
          content: 'Get Started Free',
          styles: { backgroundColor: '#2563EB', color: '#FFFFFF', padding: '16px 32px', borderRadius: '9999px', display: 'block', margin: '0 auto', fontWeight: '600' },
          settings: { url: 'https://github.com' }
        }
      ]
    },
    {
      id: '2',
      title: 'Enterprise Beta Registration',
      slug: 'enterprise-beta',
      status: 'Draft',
      lastUpdated: 'Oct 12',
      views: 0,
      leads: 0,
      elements: []
    }
  ],
  leads: [
    {
      id: 'LD-9021',
      name: 'Alex Thompson',
      email: 'a.thompson@enterprise.com',
      pageSource: 'SaaS Landing Page A',
      dateCaptured: 'Oct 24, 2023 · 09:45 AM',
      status: 'QUALIFIED'
    },
    {
      id: 'LD-9018',
      name: 'Sarah Jenkins',
      email: 'sarah.j@designstudio.io',
      pageSource: 'Webinar Registration',
      dateCaptured: 'Oct 24, 2023 · 08:12 AM',
      status: 'NEW'
    }
  ],
  addPage: (page) => set((state) => ({
    pages: state.pages.some(p => p.id === page.id) ? state.pages : [...state.pages, page]
  })),
  updatePage: (id, updates) => set((state) => ({
    pages: state.pages.map((p) => (p.id === id ? { ...p, ...updates } : p))
  })),
  deletePage: (id) => set((state) => ({
    pages: state.pages.filter((p) => p.id !== id)
  })),
  addLead: (lead) => set((state) => ({ leads: [lead, ...state.leads] })),
  updateElement: (pageId, elementId, updates) => set((state) => ({
    pages: state.pages.map((p) =>
      p.id === pageId
        ? { ...p, elements: p.elements.map((e) => e.id === elementId ? { ...e, ...updates } : e) }
        : p
    )
  })),
  deleteElement: (pageId, elementId) => set((state) => ({
    pages: state.pages.map((p) =>
      p.id === pageId
        ? { ...p, elements: p.elements.filter((e) => e.id !== elementId) }
        : p
    )
  })),
  duplicateElement: (pageId, elementId) => set((state) => ({
    pages: state.pages.map((p) => {
      if (p.id !== pageId) return p;
      const element = p.elements.find(e => e.id === elementId);
      if (!element) return p;
      const newElement = { ...element, id: Math.random().toString(36).substring(2, 11) };
      const index = p.elements.indexOf(element);
      const newElements = [...p.elements];
      newElements.splice(index + 1, 0, newElement);
      return { ...p, elements: newElements };
    })
  })),
}));
