import { bootstrapApplication } from '@angular/platform-browser';
import { defineCustomElements } from 'jeep-sqlite/loader';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// Necesario para SQLite en Web (jeep-sqlite)
defineCustomElements(window);

bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
