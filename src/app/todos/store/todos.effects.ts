import {Injectable} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {TodosApiService} from "../../todos-api.service";
import {TodosActions} from "./todos.actions";
import {catchError, map, of, switchMap} from "rxjs";

@Injectable()
export class TodosEffects{

  constructor(
    private actions$: Actions,
    private TodosApiService: TodosApiService,
    )
  {}

  loadTodos$ = createEffect(() =>
  this.actions$.pipe(
    ofType(TodosActions.loadTodos),
    switchMap(() =>
    this.TodosApiService.getTodos().pipe(
      map((todos) => TodosActions.loadTodosSuccess({ todos })),
      catchError((error) => of(TodosActions.loadTodosFailure({ error })))
    ))
  ))
}
