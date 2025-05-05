import { createActionGroup, props } from "@ngrx/store";
import { User } from "../../users.interface";

export const UsersAction = createActionGroup({
    source: 'Users',
    events: {
        'set': props<{ users: User[] }>(),
        'edit': props<{ user: User }>(),
        'create': props<{ user: User }>(),
        'delete': props<{ id: number }>(), 
    },
})