import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { UsersApiService } from '@services/users-api.service';
import { UsersActions } from './users.actions';

@Injectable()
export class UsersEffects {
    private readonly actions$ = inject(Actions);
    private readonly usersApiService = inject(UsersApiService);

    loadTodos$ = createEffect(() =>
        this.actions$.pipe(
            ofType(UsersActions.load),
            switchMap(() =>
                this.usersApiService.getUsers().pipe(
                    map(users => UsersActions.set({ users })),
                    catchError(() => of(UsersActions.error()))
                )
            )
        )
    );
}