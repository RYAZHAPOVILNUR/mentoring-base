import { Injectable } from "@angular/core";
import { User } from "./users-list/user.interface";
import { BehaviorSubject } from "rxjs";

@Injectable({ providedIn: 'root' })
export class UsersService {
    private usersSubject$ = new BehaviorSubject<User[]>([]);
    users$ = this.usersSubject$.asObservable();

    setUsers(newUsers: User[]) {
        this.usersSubject$.next(newUsers);
    }

    editUser(editedUser: User) {
        this.usersSubject$.next(this.usersSubject$.value.map(
            user => {
                if (user.id === editedUser.id) {
                    return editedUser
                } else {
                    return user
                }
            }
        ))
    }

    createUser(user: User) {
        this.usersSubject$.next([...this.usersSubject$.value, user]);
    }

    deleteUser(id: number) {
        this.usersSubject$.next(this.usersSubject$.value.filter(
            (user: User) => user.id !== id
        ))
    }

}