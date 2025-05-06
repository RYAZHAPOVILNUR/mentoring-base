import { createSelector } from "@ngrx/store";
import { User } from "../../users.interface";

interface UsersState {
    users: User[];
}

interface AppState {
    users: UsersState;
}

export const selectUsersfeature = (state: AppState) => state.users;

export const selectUsers = createSelector(
    selectUsersfeature,
    (state: UsersState) => state.users
);
