import { createSelector } from '@ngrx/store';
import { IUser } from '@interfaces/user.interface';

interface IUsersState {
    users: IUser[];
}

interface AppState {
    users: IUsersState;
}

export const selectUsersFeature = (state: AppState) => state.users;

export const selectUsers = createSelector(
    selectUsersFeature,
    (state: IUsersState) => state.users
);