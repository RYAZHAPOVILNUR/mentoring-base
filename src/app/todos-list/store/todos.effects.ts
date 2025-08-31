import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TodosApiService } from '@services/todos-api.service';
import { TodosActions } from './todos.actions';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class TodosEffects {
    private readonly actions$ = inject(Actions);
    private readonly todosApiService = inject(TodosApiService);

    loadTodos$ = createEffect(() =>
        this.actions$.pipe(
            ofType(TodosActions.load),
            switchMap(() =>
                this.todosApiService.getTodos().pipe(
                    map(todos => TodosActions.set({ todos })),
                    catchError(() => of(TodosActions.error()))
                )
            )
        )
    );
}
