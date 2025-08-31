import { createReducer, on } from '@ngrx/store';
import { UsersActions } from './users.actions';
import { IUser } from '@interfaces/user.interface';

const initialState: { users: IUser[] } = {
    users: [],
};

export const userReducer = createReducer(
    initialState,
    on(UsersActions.set, (_, { users }) => ({
        users: users,
    })),
    on(UsersActions.edit, (state, { user }) => ({
        ...state,
        users: state.users.map(u => (u.id === user.id ? user : u)),
    })),
    on(UsersActions.create, (state, { user }) => ({
        ...state,
        users: [...state.users, user],
    })),
    on(UsersActions.delete, (state, { id }) => ({
        ...state,
        users: state.users.filter(user => user.id !== id),
    })),
);