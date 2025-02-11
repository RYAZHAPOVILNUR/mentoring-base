import { createReducer, on } from '@ngrx/store';
import { User } from '../../interfaces/users.interface';
import { loadUsers, loadUsersSuccess, UserActions } from './users.actions';

const initialState: { users: User[]; loading: boolean } = {
  users: [],
  loading: false,
};

export const userReducer = createReducer(
  initialState,
  on(loadUsers, (state) => ({ ...state, loading: true })),
  on(loadUsersSuccess, (state, { users }) => ({
    ...state,
    loading: false,
    users,
  })),
  on(UserActions.set, (state, payload) => ({
    ...state,
    users: payload.users,
  })),
  on(UserActions.edit, (state, payload) => ({
    ...state,
    users: state.users.map((user) =>
      user.id === payload.user.id ? payload.user : user
    ),
  })),
  on(UserActions.create, (state, payload) => ({
    ...state,
    users: [...state.users, payload.user],
  })),
  on(UserActions.delete, (state, payload) => ({
    ...state,
    users: [...state.users.filter((user) => user.id !== payload.id)],
  }))
);
