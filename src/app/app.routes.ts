// app.routes.ts
import { Routes } from '@angular/router';
import { AppComponent } from './app';
import { UwuComponent } from './ola/uwu/uwu';

export const routes: Routes = [
    { path: '', component: AppComponent },
    { path: 'uwu', component: UwuComponent },
    { path: '**', redirectTo: '' },
    { path: 'api', component: UwuComponent }
];