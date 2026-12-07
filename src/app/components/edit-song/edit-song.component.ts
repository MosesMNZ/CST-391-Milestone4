import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SongInput } from '../../models/song';
import { Category } from '../../models/category';
import { Language } from '../../models/language';
import { SongService } from '../../services/song.service';

@Component({
    selector: 'app-edit-song',
    templateUrl: './edit-song.component.html',
    styleUrl: './edit-song.component.css'
})
export class EditSongComponent implements OnInit {

    songId: number = 0;
    song: SongInput | null = null;

    categories: Category[] = [];
    languages: Language[] = [];

    errorMessage: string = '';
    isSaving: boolean = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private songService: SongService
    ) { }

    ngOnInit(): void {
        this.songId = Number(this.route.snapshot.paramMap.get('id'));

        this.loadSong();
        this.loadCategories();
        this.loadLanguages();
    }

    // Retrieve the existing song information.
    loadSong(): void {
        this.songService.getSongById(this.songId).subscribe({
            next: (song) => {
                this.song = {
                    title: song.title,
                    artist: song.artist,
                    categoryId: song.categoryId,
                    languageId: song.languageId,
                    lyrics: song.lyrics,
                    durationSeconds: song.durationSeconds,
                    isActive: Boolean(song.isActive)
                };
            },
            error: () => {
                this.errorMessage = 'Unable to load song details.';
            }
        });
    }

    // Retrieve available categories.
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

    // Retrieve available languages.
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

    // Submit the updated song information.
    updateSong(): void {
        if (!this.song) {
            return;
        }

        this.errorMessage = '';

        if (!this.song.title.trim() ||
            !this.song.artist.trim() ||
            !this.song.categoryId ||
            !this.song.languageId) {

            this.errorMessage = 'Please complete all required fields.';
            return;
        }

        this.isSaving = true;

        this.songService.updateSong(this.songId, this.song).subscribe({
            next: () => {
                this.isSaving = false;
                alert('Song updated successfully.');
                this.router.navigate(['/songs']);
            },
            error: (error) => {
                this.isSaving = false;
                this.errorMessage = error.error?.error
                    || 'Unable to update the song.';
            }
        });
    }
}
