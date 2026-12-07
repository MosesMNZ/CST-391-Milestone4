import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SongInput } from '../../models/song';
import { Category } from '../../models/category';
import { Language } from '../../models/language';
import { SongService } from '../../services/song.service';

@Component({
    selector: 'app-create-song',
    templateUrl: './create-song.component.html',
    styleUrl: './create-song.component.css'
})
export class CreateSongComponent implements OnInit {

    categories: Category[] = [];
    languages: Language[] = [];

    errorMessage: string = '';
    isSaving: boolean = false;

    song: SongInput = {
        title: '',
        artist: '',
        categoryId: 0,
        languageId: 0,
        lyrics: null,
        durationSeconds: null,
        isActive: true
    };

    constructor(
        private songService: SongService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadCategories();
        this.loadLanguages();
    }

    // Load categories for the dropdown.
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

    // Load languages for the dropdown.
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

    // Submit the new song to the REST API.
    createSong(): void {
        this.errorMessage = '';

        if (!this.song.title.trim() ||
            !this.song.artist.trim() ||
            this.song.categoryId === 0 ||
            this.song.languageId === 0) {

            this.errorMessage = 'Please complete all required fields.';
            return;
        }

        this.isSaving = true;

        this.songService.createSong(this.song).subscribe({
            next: () => {
                this.isSaving = false;
                alert('Song created successfully.');
                this.router.navigate(['/songs']);
            },
            error: (error) => {
                this.isSaving = false;
                this.errorMessage = error.error?.error
                    || 'Unable to create the song.';
            }
        });
    }
}
