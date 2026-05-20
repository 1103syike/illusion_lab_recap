import { Routes } from '@angular/router';

import { EnterPage } from './pages/enter-page/enter-page';
import { GuidePage } from './pages/guide-page/guide-page';
import { HomePage } from './pages/home-page/home-page';
import { MindSpectrumPage } from './pages/mind-spectrum-page/mind-spectrum-page';

export const routes: Routes = [
  {
    path: '',
    title: 'Illusion Lab',
    component: GuidePage,
  },
  {
    path: 'enter',
    title: 'Immersive Experience',
    component: EnterPage,
  },
  {
    path: 'home',
    title: 'Illusion Lab Projects',
    component: HomePage,
  },
  {
    path: 'mindspectrum',
    title: 'Mind Spectrum',
    component: MindSpectrumPage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
