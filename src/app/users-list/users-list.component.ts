import { AsyncPipe, formatDate, NgFor } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { UsersApiService } from "../users-api.service";
import { UserCardComponent } from "./user-card/user-card.component";
import { UsersService } from "../users.service";
import { CreateUserFormComponent } from "../create-user-form/create-user-form.component";

export interface User {
    id: number;
    name: string;
    username?: string;
    email: string;
    address?: {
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
    imports: [NgFor, UserCardComponent, AsyncPipe, CreateUserFormComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
})

export class UsersListComponent {

    readonly usersApiService = inject(UsersApiService)

    readonly usersService = inject(UsersService)

    // users = this.usersService.users;

    constructor() {

        this.usersApiService.getUsers().subscribe(
            (response: any) => {
                this.usersService.setUsers(response);
            });

        this.usersService.users$.subscribe(
            // users => console.log(users)
        )    
    }

    deleteUser(id: number) {
        this.usersService.deleteUser(id);
    }

    public createUser(formDate: any) {
        this.usersService.createUser ({
            id: new Date().getTime(),
            name: formDate.name,
            email: formDate.email,
            website: formDate.website,
            company: {
                name: formDate.companyName
            }
        });
    }
}