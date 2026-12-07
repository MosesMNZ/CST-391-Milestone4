import { Component, OnInit } from '@angular/core';
import { Song, SongFilters } from '../../models/song';
import { Category } from '../../models/category';
import { Language } from '../../models/language';
import { SongService } from '../../services/song.service';

@Component({
    selector: 'app-list-songs',
    templateUrl: './list-songs.component.html',
    styleUrl: './list-songs.component.css'
})
export class ListSongsComponent implements OnInit {

    songs: Song[] = [];
    categories: Category[] = [];
    languages: Language[] = [];

    search: string = '';
    categoryId: number | null = null;
    languageId: number | null = null;

    errorMessage: string = '';
    successMessage: string = '';

    constructor(private songService: SongService) { }

    ngOnInit(): void {
        this.loadSongs();
        this.loadCategories();
        this.loadLanguages();
    }

    // Retrieve songs using the selected filters.
    loadSongs(): void {
        const filters: SongFilters = {};

        if (this.search.trim()) {
            filters.search = this.search.trim();
        }

        if (this.categoryId !== null) {
            filters.categoryId = this.categoryId;
        }

        if (this.languageId !== null) {
            filters.languageId = this.languageId;
        }

        this.errorMessage = '';

        this.songService.getSongs(filters).subscribe({
            next: (songs) => {
                this.songs = songs;
            },
            error: () => {
                this.errorMessage = 'Unable to load songs.';
            }
        });
    }

    // Retrieve categories from the API.
    loadCategories(): void {
        this.songService.getCategories().subscribe({
            next: (categories) => {
                this.categories = categories;
            },
            error: () => {
                this.errorMessage = 'Unable to load categories.';
            }
        });
    }

    // Retrieve languages from the API.
    loadLanguages(): void {
        this.songService.getLanguages().subscribe({
            next: (languages) => {
                this.languages = languages;
            },
            error: () => {
                this.errorMessage = 'Unable to load languages.';
            }
        });
    }

    // Clear all search filters.
    resetFilters(): void {
        this.search = '';
        this.categoryId = null;
        this.languageId = null;
        this.loadSongs();
    }

    // Delete a song after user confirmation.
    deleteSong(song: Song): void {
        if (!confirm(`Are you sure you want to delete "${song.title}"?`)) {
            return;
        }

        this.errorMessage = '';
        this.successMessage = '';

        this.songService.deleteSong(song.songId).subscribe({
            next: () => {
                this.successMessage = 'Song deleted successfully.';
                this.loadSongs();
            },
            error: () => {
                this.errorMessage = 'Unable to delete the song.';
            }
        });
    }
}
