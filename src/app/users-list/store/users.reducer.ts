import { createReducer, on } from "@ngrx/store";
import { UsersAction } from "./user.action";
import { User } from "../../users.interface";

// const initialState: { users: User[] } = {
//     users: [],
// };

export interface UsersState {
    users: User[];
  }
  
  const initialState: UsersState = {
    users: [],
  };

export const userReducer = createReducer(
    initialState,
    on(UsersAction.set, (state, { users }) => ({
        ...state,
        users, 
    })),
    on(UsersAction.edit, (state, { user }) => ({
        ...state,
        users: state.users.map((u) =>
            (u.id === user.id ? user : u)),
    })),
    on(UsersAction.create, (state, { user }) => ({
        ...state,
        users: [...state.users, user],
    })),
    on(UsersAction.delete, (state, { id }) => ({
        ...state,
        users: state.users.filter((u) => u.id !== id),
    }))
);