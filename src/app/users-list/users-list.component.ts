import { NgFor, NgIf } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, inject, Injectable } from "@angular/core";
import { RouterOutlet } from "@angular/router";

export interface User {
    id: number;
    name: string;
    username: string;
    website: string;
    email: string;
    company: {
        name: string;
    }
}
Injectable()


@Component({
    selector: 'app-users-list',
    standalone: true,
    imports: [NgFor],
    templateUrl: './users-list.component.html',
    styleUrl: './users-list.component.scss',
})
export class UsersListComponent {
  
    readonly apiService = inject(HttpClient);
    users: User[] = [];
    
    constructor() {
        this.apiService.get<User[]>('https://jsonplaceholder.typicode.com/users').subscribe(
            (response: User[]) => {
                this.users = response;
                console.log('USERS: ', this.users)
            }
        )
    }
    
    deleteUser(id: number) {
        this.users = this.users.filter(
            item => {
                if (id === item.id) {
                    return false
                } else {
                    return true;
                }
            }
        )
    }
}