import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          // This prevents PrimeNG from automatically switching to dark mode
          // It will only switch if the <html> tag has the class 'my-app-dark'
          darkModeSelector: '.my-app-dark',
        },
      },
    }),
  ],
};
