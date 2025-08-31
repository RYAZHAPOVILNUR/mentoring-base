import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { IUser } from "@interfaces/user.interface";

export const UsersActions = createActionGroup({
    source: "users",
    events: {
        'load': emptyProps(),
        'set': props<{ users: IUser[] }>(),
        'edit': props<{ user: IUser }>(),
        'create': props<{ user: IUser }>(),
        'delete': props<{ id: number }>(),
        'error': emptyProps()
    },
});