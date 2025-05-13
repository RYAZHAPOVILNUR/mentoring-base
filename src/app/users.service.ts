import {Injectable} from "@angular/core";
import {User} from "./users-list/users-list.component";
import {BehaviorSubject} from "rxjs";
import {FormControl} from "@angular/forms";

@Injectable({providedIn: 'root'})
export class UsersService{
  usersSubject$ = new BehaviorSubject<User[]>([])
  users$  = this.usersSubject$.asObservable()

  setUsers(users: User[]) {
    this.usersSubject$.next(users);
  }

  editUser(editedUser: User) {
    this.usersSubject$.next(
      this.usersSubject$.value.map(
        (user:User):User => {
          if (user.id === editedUser.id) {
            return editedUser;
          } else {
            return user;
          }
        }
      )
    )
  }

    createUser(user: { website: any; name: any; company: { name: FormControl<null> }; id: number; email: any }) {

    const userIsExisting = this.usersSubject$.value.find(
      currentElement => currentElement.email === user.email
    )

    if (userIsExisting !== undefined) {
      alert('Этот адрес электронной почты уже используется');
    } else {
      // this.usersSubject$.next(
      //   [...this.usersSubject$.value, user]
      // )
    }
  }

  deleteUser(id: number) {
    this.usersSubject$.next(
      this.usersSubject$.value.filter(
        (item:User):boolean => {
          if (id === item.id) {
            return false
          } else {
            return true;
          }
        }
      )
    )
  }
}
