import { Injectable } from "@angular/core";
import { User } from "./users.interface";
import { BehaviorSubject } from "rxjs";


@Injectable({
    providedIn: 'root',
})

export class UsersService {

    private usersSubject$ = new BehaviorSubject<User[]>([]);

    users$ = this.usersSubject$.asObservable();

    setUsers(users: User[]): void {
        this.usersSubject$.next(users)
    };

    editUser(editedUser: User): void {
        this.usersSubject$.next(
            this.usersSubject$.value.map(
                user => {
                    return user.id === editedUser.id ? editedUser : user;
                }
            )
        )
    };
    
    createUser(user: User): void {
        const existingUser: User | undefined = this.usersSubject$.value.find(
            (currentElement: User) => currentElement.email === user.email
        )

        if (existingUser !== undefined) {
            alert('ТАКОЙ EMAIL УЖЕ ЗАРЕГИСТРИРОВАН');
        } else {
            this.usersSubject$.next([...this.usersSubject$.value, user]);
            alert('НОВЫЙ USER УСПЕШНО ДОБАВЛЕН');
        }
    };

    deleteUser(id: number): void {
        this.usersSubject$.next(
            this.usersSubject$.value.filter(
                (item: User) => {
                    return id === item.id ? false : true;
                }
            )
        )
    };
    
}
