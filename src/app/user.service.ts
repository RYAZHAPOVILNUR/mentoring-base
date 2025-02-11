import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { User } from './interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private usersSubject$ = new BehaviorSubject<User | null>(null);
  private readonly router = inject(Router);
  users$ = this.usersSubject$.asObservable();
  private user: User = {
    name: 'Name',
    isAdmin: false,
  };

  get isAdmin() {
    return this.usersSubject$.value?.isAdmin;
  }

  loginAsAdmin() {
    this.usersSubject$.next({ name: 'Admin', isAdmin: true });
  }

  loginAsUser() {
    this.usersSubject$.next({ name: 'User', isAdmin: false });
  }

  logout() {
    this.usersSubject$.next(null);
    this.router.navigate(['/users']);
  }
}
