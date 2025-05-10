import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface IUser {
  name: string;
  email: string;
  isAdmin: boolean | null;
}

@Injectable({
  providedIn: 'root'
})

export class UserService {

  private readonly userSubject$: BehaviorSubject<IUser | null> = new BehaviorSubject<IUser | null>(null);
  public readonly user$ = this.userSubject$.asObservable();

  private user: IUser = {
    name: 'Ilnyr',
    email: 'Ryajapov',
    isAdmin: null,
  }
  
  logIsAdmin(): void {
    this.userSubject$.next({ ...this.user, isAdmin: true })
    console.log('Вошли как админ', this.userSubject$.value)
  }

  logIsUser(): void {
    this.userSubject$.next({ ...this.user, isAdmin: false })
    console.log('Вошли как юзер', this.userSubject$.value)
  }

  get isAdmin() {
    return this.userSubject$.value?.isAdmin
  }

  logout(): void {
    this.userSubject$.next(null)
    console.log(this.userSubject$)
  }

}
