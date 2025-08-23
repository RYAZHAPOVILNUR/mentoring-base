import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface IUserWithRole {
	name: string;
	email: string;
	isAdmin: boolean | null;	
}

@Injectable({
	providedIn: 'root'
})
export class UserService {
	private readonly userSubject$ = new BehaviorSubject<IUserWithRole | null>(null);
	public readonly user$ = this.userSubject$.asObservable();

	private user: IUserWithRole = {
		name: 'Muhammad',
		email: 'User-Role@gmail.com',
		isAdmin: null,
	}

	loginAsAdmin() {
		this.userSubject$.next({ ...this.user, isAdmin: true });
	}

	loginAsUser() {
		this.userSubject$.next({ ...this.user, isAdmin: false });
	}
	
	get isAdmin() {
		return this.userSubject$.value?.isAdmin;
	}
	
	logout() {
		this.userSubject$.next(null);
		console.log(this.userSubject$)
	}
}