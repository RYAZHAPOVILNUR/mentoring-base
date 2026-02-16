import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface IAuthUser {
	name: string;
	email: string;
	isAdmin: boolean;	
}

@Injectable({
	providedIn: 'root'
})
export class UserService {
	private readonly userSubject$ = new BehaviorSubject<IAuthUser | null>(null);
	public readonly user$ = this.userSubject$.asObservable();

	private user: IAuthUser = {
		name: 'Muhammad',
		email: 'User-Role@gmail.com',
		isAdmin: false,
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
	}
}