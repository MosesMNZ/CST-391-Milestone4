import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Song, SongInput, SongFilters } from '../models/song';
import { Category } from '../models/category';
import { Language } from '../models/language';

@Injectable({
    providedIn: 'root'
})
export class SongService {

    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    // Retrieve songs with optional search and filters.
    getSongs(filters: SongFilters = {}): Observable<Song[]> {
        let params = new HttpParams();

        if (filters.search) {
            params = params.set('search', filters.search);
        }

        if (filters.categoryId !== undefined) {
            params = params.set('categoryId', filters.categoryId);
        }

        if (filters.languageId !== undefined) {
            params = params.set('languageId', filters.languageId);
        }

        return this.http.get<Song[]>(
            `${this.apiUrl}/songs`, { params }
        );
    }

    // Retrieve a song by its ID.
    getSongById(id: number): Observable<Song> {
        return this.http.get<Song>(
            `${this.apiUrl}/songs/${id}`
        );
    }

    // Create a new song.
    createSong(song: SongInput): Observable<Song> {
        return this.http.post<Song>(
            `${this.apiUrl}/songs`, song
        );
    }

    // Update an existing song.
    updateSong(id: number, song: SongInput): Observable<Song> {
        return this.http.put<Song>(
            `${this.apiUrl}/songs/${id}`, song
        );
    }

    // Delete a song.
    deleteSong(id: number): Observable<void> {
        return this.http.delete<void>(
            `${this.apiUrl}/songs/${id}`
        );
    }

    // Retrieve available categories.
    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(
            `${this.apiUrl}/categories`
        );
    }

    // Retrieve available languages.
    getLanguages(): Observable<Language[]> {
        return this.http.get<Language[]>(
            `${this.apiUrl}/languages`
        );
    }
}
