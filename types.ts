
export interface ArtPiece {
  id: string;
  title: string;
  artist: string;
  year: string;
  description: string;
  imageUrl: string;
  curatorInsight?: string;
  dimensions: string;
  medium: string;
}

export type GalleryState = 'entrance' | 'space' | 'detail';
