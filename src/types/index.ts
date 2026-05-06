export interface PageElement {
  id: string;
  type: 'text' | 'image' | 'button' | 'form' | 'video' | 'section';
  content: string;
  styles: Record<string, any>;
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  status: 'Published' | 'Draft';
  lastUpdated: string;
  views: number;
  leads: number;
  elements: PageElement[];
  seo?: {
    title: string;
    description: string;
  };
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  pageSource: string;
  dateCaptured: string;
  status: 'QUALIFIED' | 'NEW' | 'CONTACTED';
}
