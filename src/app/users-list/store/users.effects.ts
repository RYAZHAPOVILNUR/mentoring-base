import { Injectable } from "@angular/core";
import { UsersApiService } from "../../users-api.service";
import { UsersActions } from "./users.actions";
import { catchError, map, of, switchMap } from "rxjs";
import { Actions, createEffect, ofType } from "@ngrx/effects";

@Injectable()
export class UsersEffects {

  constructor(
    private actions$: Actions,
    private UsersApiService: UsersApiService
  )
  {}

  loadUsers$ = createEffect(() =>
  this.actions$.pipe(
    ofType(UsersActions.loadUsers),
    switchMap(() =>
    this.UsersApiService.getUsers().pipe(
      map((users) => UsersActions.loadUsersSuccess({ users })),
      catchError((error) => of(UsersActions.loadUsersFailed({ error })))
    ))
  ))
}
