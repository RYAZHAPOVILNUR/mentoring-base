import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TodosApiService } from '../../todos-api.service';
import { map, switchMap } from 'rxjs';
import { loadTodos, loadTodosSuccess } from './todos.actions';

export const TodosEffects = createEffect(
  () => {
    const actions$ = inject(Actions);
    const apiService = inject(TodosApiService);
    return actions$.pipe(
      ofType(loadTodos),
      switchMap(() =>
        apiService.getTodos().pipe(map((todos) => loadTodosSuccess({ todos })))
      )
    );
  },
  { functional: true }
);
