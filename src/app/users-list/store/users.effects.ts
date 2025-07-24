import {inject, Injectable} from "@angular/core";
import { UsersApiService } from "../../users-api.service";
import { UsersActions } from "./users.actions";
import { catchError, map, of, switchMap } from "rxjs";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import {User} from "../users-list.component";

@Injectable()
export class UsersEffects {
  actions$: Actions = inject(Actions);
  UsersApiService: UsersApiService = inject(UsersApiService);

  loadUsers$ = createEffect(() =>
  this.actions$.pipe(
    ofType(UsersActions.loadUsers),
    switchMap(() =>
    this.UsersApiService.getUsers().pipe(
      map((users: User[]) => UsersActions.loadUsersSuccess({ users })),
      catchError((error) => of(UsersActions.loadUsersFailed({ error })))
    ))
  ))
}
