import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { ListSongsComponent } from './components/list-songs/list-songs.component';
import { CreateSongComponent } from './components/create-song/create-song.component';
import { DisplaySongComponent } from './components/display-song/display-song.component';
import { EditSongComponent } from './components/edit-song/edit-song.component';
import { AboutComponent } from './components/about/about.component';

@NgModule({
    declarations: [
        AppComponent,
        HomeComponent,
        ListSongsComponent,
        CreateSongComponent,
        DisplaySongComponent,
        EditSongComponent,
        AboutComponent
    ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        FormsModule
    ],
    providers: [
        provideHttpClient()
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
