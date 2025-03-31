import { NgFor } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component, inject } from "@angular/core";


export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
      street: string;
      suite: string;
      city: string;
      zipcode: string;
      geo: {
        lat: string;
        lng: string;
        }
    }
    website: string;
    company: {
        name: string;
    }
}



@Component({
    selector: 'app-users-list',
    templateUrl: './users-list.component.html',
    styleUrl: './users-list.component.scss',
    standalone: true,
    imports: [NgFor]
})

export class UsersListComponent {
    readonly apiServise = inject(HttpClient);
    users: User[] = [];

    constructor() {
        this.apiServise.get('https://jsonplaceholder.typicode.com/users').subscribe(
            (response: any) => {
                this.users = response;
            }
        );
    }

    deleteUser(id: number) {
        this.users = this.users.filter(
            item => item.id !== id
        )
    }
}

