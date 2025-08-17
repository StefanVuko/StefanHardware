export interface Blog {
  id?: number;
  heading: string;
  text: string;
  type: string;
  summary: string;
  keywords: string;
  date: string;
  isPinned: boolean;
}

export interface BlogPreviewProps {
  blog: Blog;
}

export interface FilterProps {
  onSortChange: (order: string) => void;
  currentSort: string;
  onTagChange: (tag: string) => void;
  selectedTags: string[];
}
