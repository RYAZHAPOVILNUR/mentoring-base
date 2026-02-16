import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { registerLocaleData } from '@angular/common';
import localeRu from '@angular/common/locales/ru';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
  
  registerLocaleData(localeRu);
