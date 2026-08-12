/** Raw post shape as returned by the JSONPlaceholder API. */
export interface PostDto {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface PostEntity extends PostDto {
  thumbnailUrl: string;
  detailImageUrl?: string;
  isFavorite: boolean;
  favoritedAt?: number;
}
