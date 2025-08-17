export interface Blog {
  id?: number;
  heading: string;
  text: string;
  summary: string;
  date: string;
  type: string;
  keywords: string;
  isPinned: boolean;
}

export interface BlogResponse {
  blogs: Blog[];
}

export interface ApiError {
  message: string;
  status: number;
}
