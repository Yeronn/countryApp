import { Routes } from '@angular/router';
import { HomePage } from './shared/pages/home-page/home-page';

export const routes: Routes = [

  {
    path: '',
    component: HomePage,
  },

  {
    path: 'country',
    loadChildren: () => import('./country/country.routes'),
    //el archivo se encargara de manejar todas las rutas hijas de country
  },

  {
    path: '**',
    redirectTo: ''
  }
];
