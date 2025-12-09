export interface SimpsonsCharacter {
  id?: number | string;
  name?: string;
  image?: string;
  voice?: string;
  [key: string]: any;
}

export interface SimpsonsListResponse {
  count: number;
  next: string;
  prev: string | null;
  pages: number;
  results: SimpsonsCharacter[];
}
