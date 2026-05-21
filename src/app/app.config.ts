// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations'; // <-- Importar esto

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations() // <-- Agregar a los proveedores principales
  ]
};
