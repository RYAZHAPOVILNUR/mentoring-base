// import { Injectable } from '@angular/core';
// import { IUser } from '../interfaces/user.interface';
// import { BehaviorSubject } from 'rxjs';

// @Injectable({ providedIn: 'root' })
// export class UsersService {
//     private usersSubject$ = new BehaviorSubject<IUser[]>([]);
//     public users$ = this.usersSubject$.asObservable();

//     public setUsers(users: IUser[]): void {
//         this.usersSubject$.next(users);
//     }

//     public editUser(editedUser: IUser): void {
//         const updatedUsers = this.usersSubject$.value.map(user =>
//             user.id === editedUser.id ? editedUser : user
//         );
//         this.usersSubject$.next(updatedUsers);
//     }

//     public createUser(newUser: IUser): boolean {
//         const exists = this.usersSubject$.value.some(user => user.email === newUser.email);
//         if (exists) return false;

//         this.usersSubject$.next([...this.usersSubject$.value, newUser]);
//         return true;
//     }

//     public deleteUser(id: number): void {
//         this.usersSubject$.next(this.usersSubject$.value.filter(user => user.id !== id));
//     }
// }
