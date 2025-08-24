import { IUser } from "@interfaces/user.interface";
import { createActionGroup, props } from "@ngrx/store";

export const UsersActions = createActionGroup({
    source: 'Users',
    events: {
        'set': props<{ users: IUser[] }>(),
        'edit': props<{ user: IUser }>(),
        'create': props<{ user: IUser }>(),
        'delete': props<{ id: number }>(),
    }
});