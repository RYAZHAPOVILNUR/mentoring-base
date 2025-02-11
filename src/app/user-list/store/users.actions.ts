import { createAction, createActionGroup, props } from '@ngrx/store';
import { User } from '../../interfaces/users.interface';

export const UserActions = createActionGroup({
  source: 'Users',
  events: {
    set: props<{ users: User[] }>(),

    edit: props<{ user: User }>(),

    create: props<{ user: User }>(),

    delete: props<{ id: number }>(),
  },
});

export const loadUsers = createAction('[User List] Load Users');

export const loadUsersSuccess = createAction(
  '[User List] Load Users Success',
  props<{ users: User[] }>()
);
