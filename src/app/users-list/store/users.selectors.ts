import { createSelector } from "@ngrx/store";
import { User } from "../../users.interface";

interface UserState {
    users: User[];
}

interface AppState {
    users: UserState;
}

export const selectUsersfeature = (state: AppState) => state.users;

export const selectUsers = createSelector(
    selectUsersfeature,
    (state: UserState) => state.users
);
