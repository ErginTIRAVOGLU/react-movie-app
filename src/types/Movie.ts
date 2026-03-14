

export interface MovieResponse {
  adult: boolean;
  backdrop_path: string;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string; // ISO format string, örn: "2026-02-12"
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MovieDB {
  $id: string
  $sequence: number
  $permissions: string[]
  $databaseId: string
  $tableId: string
  $createdAt: string
  $updatedAt: string

  searchTerm: string;
  count: number;
  poster_url: string;
  movie_id: number;
}