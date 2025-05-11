import { createReducer, on } from "@ngrx/store";
import { UsersAction } from "./user.action";
import { User } from "../../users.interface";

const initialState: { users: User[] } = {
    users: [],
};

export const userReducer = createReducer(
    initialState,
    on(UsersAction.set, (state, payload) => ({
        ...state,
        users: payload.users, 
    })),

    on(UsersAction.edit, (state, payload) => ({
        ...state,
        users: state.users.map((user: User) =>
            user.id === payload.user.id ? payload.user : user
        ),
    })),

    on(UsersAction.create, (state, payload) => ({
        ...state,
        users: [...state.users, payload.user],
    })),

    on(UsersAction.delete, (state, payload) => ({
        ...state,
        users: state.users.filter((user: User) => user.id !== payload.id),
    }))
    
);
