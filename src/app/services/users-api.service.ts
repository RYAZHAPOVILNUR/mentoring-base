import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../interfaces/user.interface';

@Injectable({ providedIn: 'root' })
export class UsersApiService {
    private readonly apiService = inject(HttpClient);

    public getUsers(): Observable<IUser[]> {
        return this.apiService.get<IUser[]>('https://jsonplaceholder.typicode.com/users');
    }
}


