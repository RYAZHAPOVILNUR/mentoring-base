import {inject, Injectable} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {TodosApiService} from "../../todos-api.service";
import {TodosActions} from "./todos.actions";
import {catchError, map, of, switchMap} from "rxjs";
import {Todo} from "../todos.component";

@Injectable()
export class TodosEffects{
    actions$:Actions = inject(Actions);
    TodosApiService:TodosApiService = inject(TodosApiService) ;

  loadTodos$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TodosActions.loadTodos),
      switchMap(() =>
        this.TodosApiService.getTodos().pipe(
          map((todos: Todo[]) => TodosActions.loadTodosSuccess({ todos })),
          catchError((error) => of(TodosActions.loadTodosFailure({ error })))
        ))
    ))
}
