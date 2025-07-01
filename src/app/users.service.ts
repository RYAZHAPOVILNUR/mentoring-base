import { Injectable } from "@angular/core";
import { User } from "./user.interface";
import { BehaviorSubject } from "rxjs";

@Injectable({ providedIn: 'root' })

export class UsersService {

    private usersSubject$ = new BehaviorSubject<User[]>([]);
    users$ = this.usersSubject$.asObservable()

    setUsers(users: User[]) {
        this.usersSubject$.next(users)
    };

    editUser(editedUser: User) {
        this.usersSubject$.next(
            this.usersSubject$.value.map(
                (user: User) => user.id === editedUser.id ? editedUser : user
            )
        )
    };

    createUser(user: User) { 
        const existingUser: User | undefined = this.usersSubject$.value.find(
            (currentElement: User) => currentElement.email === user.email
        )
        if(existingUser) {
            alert('Такой email уже зарегистрирован')
        } else {
            this.usersSubject$.next([ ...this.usersSubject$.value, user ])
            alert('Новый user добавлен')
        }
    };

    deleteUser(id: number) { 
        this.usersSubject$.next(
            this.usersSubject$.value.filter(
                (user: User) => id === user.id ? false : true
            )
        )
    };

}
