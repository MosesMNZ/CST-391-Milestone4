import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Song } from '../../models/song';
import { SongService } from '../../services/song.service';

@Component({
    selector: 'app-display-song',
    templateUrl: './display-song.component.html',
    styleUrl: './display-song.component.css'
})
export class DisplaySongComponent implements OnInit {

    song: Song | null = null;
    errorMessage: string = '';

    constructor(
        private route: ActivatedRoute,
        private songService: SongService
    ) { }

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.loadSong(id);
    }

    // Retrieve the selected song from the REST API.
    loadSong(id: number): void {
        this.songService.getSongById(id).subscribe({
            next: (song) => {
                this.song = song;
            },
            error: () => {
                this.errorMessage = 'Unable to load song details.';
            }
        });
    }
}
