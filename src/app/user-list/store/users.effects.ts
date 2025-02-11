import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, switchMap } from 'rxjs';
import { loadUsers, loadUsersSuccess } from './users.actions';
import { UsersApiService } from '../../users-api.service';

export const UsersEffects = createEffect(
  () => {
    const actions$ = inject(Actions);
    const apiService = inject(UsersApiService);
    return actions$.pipe(
      ofType(loadUsers),
      switchMap(() =>
        apiService.getUsers().pipe(map((users) => loadUsersSuccess({ users })))
      )
    );
  },
  { functional: true }
);
