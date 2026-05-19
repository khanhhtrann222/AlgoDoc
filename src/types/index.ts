export interface Attachment {
  id: string;
  name: string;
  url: string; // Internal object URL or external link
  type: 'pdf' | 'image' | 'code';
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  statement: string; // Markdown + LaTeX
  tags: string[];
  groups: string[]; // e.g., ["HSG9", "Đắk Lắk"]
  editorial?: string;
  sourceCode?: string;
  difficulty?: string;
  notes?: string;
  attachments?: Attachment[];
  createdAt: number;
  updatedAt: number;
}

export type UserRole = 'guest' | 'admin' | 'root';
