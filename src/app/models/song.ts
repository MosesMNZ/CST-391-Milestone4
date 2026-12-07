export interface Song {
    songId: number;
    title: string;
    artist: string;
    categoryId: number;
    category: string;
    languageId: number;
    language: string;
    lyrics: string | null;
    durationSeconds: number | null;
    isActive: boolean;
    createdAt: string;
}

// Data used when creating or updating a song.
export interface SongInput {
    title: string;
    artist: string;
    categoryId: number;
    languageId: number;
    lyrics: string | null;
    durationSeconds: number | null;
    isActive: boolean;
}

// Optional search and filter parameters.
export interface SongFilters {
    search?: string;
    categoryId?: number;
    languageId?: number;
}
