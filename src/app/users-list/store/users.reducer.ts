import { createReducer, on } from '@ngrx/store';
import { UsersActions } from './users.actions';
import { IUser } from '@interfaces/user.interface';

export interface IUsersState {
    users: IUser[];
}

const initialState: IUsersState = {
    users: [],
};

export const userReducer = createReducer(
    initialState,
    on(UsersActions.set, (_, { users }) => ({
        users: users,
    })),
    on(UsersActions.edit, (state, { user }) => ({
        ...state,
        users: state.users.map((u: IUser) => (u.id === user.id ? user : u)),
    })),
    on(UsersActions.create, (state, { user }) => ({
        ...state,
        users: [...state.users, user],
    })),
    on(UsersActions.delete, (state, { id }) => ({
        ...state,
        users: state.users.filter((user: IUser) => user.id !== id),
    })),
);