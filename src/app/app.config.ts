import {ApplicationConfig, isDevMode} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient} from "@angular/common/http";
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore } from '@ngrx/store';
import {userReducer} from "./users-list/store/user.reducer";
import {provideStoreDevtools} from "@ngrx/store-devtools";
import {todoReducer} from "./todos/store/todos.reducer";
import {provideEffects} from "@ngrx/effects";
import {UsersEffects} from "./users-list/store/users.effects";
import {TodosEffects} from "./todos/store/todos.effects";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync(),
    provideEffects(UsersEffects, TodosEffects),
    provideStore({
      users: userReducer,
      todos: todoReducer
    }),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode})
]
};
