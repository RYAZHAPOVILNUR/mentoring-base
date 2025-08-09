import { Injectable } from '@angular/core';
import { IUser } from '../interfaces/user.interface';
import { BehaviorSubject } from 'rxjs';
import { NotificationService } from '../notifications/notification.service';

@Injectable({ providedIn: 'root' })
export class UsersService {
    private usersSubject$ = new BehaviorSubject<IUser[]>([]);
    public usersObservable$ = this.usersSubject$.asObservable();

    constructor(private notification: NotificationService) {}

    public setUsers(users: IUser[]): void {
        this.usersSubject$.next(users);
    }

    public editUser(editedUser: IUser): boolean {
        const index = this.usersSubject$.value.findIndex(user => user.id === editedUser.id);

        if (index === -1) return false;

        const updatedUsers = [...this.usersSubject$.value];
        updatedUsers[index] = editedUser;

        this.usersSubject$.next(updatedUsers);
        return true;
    }

    public createUser(newUser: IUser): boolean {
        const exists = this.usersSubject$.value.some(user => user.email === newUser.email);
        if (exists) return false;

        this.usersSubject$.next([...this.usersSubject$.value, newUser]);
        return true;
    }

    public deleteUser(id: number): boolean {
        const exists = this.usersSubject$.value.some(user => user.id === id);
        if (!exists) return false;

        this.usersSubject$.next(
            this.usersSubject$.value.filter(user => user.id !== id)
        );
        return true;
    }
}
