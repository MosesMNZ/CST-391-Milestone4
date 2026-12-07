import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { ListSongsComponent } from './components/list-songs/list-songs.component';
import { CreateSongComponent } from './components/create-song/create-song.component';
import { DisplaySongComponent } from './components/display-song/display-song.component';
import { EditSongComponent } from './components/edit-song/edit-song.component';
import { AboutComponent } from './components/about/about.component';

const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'songs', component: ListSongsComponent },
    { path: 'create-song', component: CreateSongComponent },
    { path: 'display-song/:id', component: DisplaySongComponent },
    { path: 'edit-song/:id', component: EditSongComponent },
    { path: 'about', component: AboutComponent },
    { path: '**', redirectTo: '' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule { }
