import { AsyncPipe, NgFor } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { UsersApiService } from "../users-api.service";
import { UserCardComponent } from "./user-card/user-card.component";
import { UsersService } from "../users.service";
import { CreateUserFormComponent } from "../create-user-form/create-user-form.component";
import { CreateUser } from "../users.interface";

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

    constructor() {

        this.usersApiService.getUsers().subscribe(
            (response: any) => {
                this.usersService.setUsers(response)
            })   
    };

    deleteUser(id: number) {
        this.usersService.deleteUser(id)
    };

    editUser(user: any) {
        this.usersService.editUser({
            ...user,
            company: {
                name: user.companyName,
            },
        })
    };

    public createUser(formDate: CreateUser) {
        this.usersService.createUser ({
            id: new Date().getTime(),
            name: formDate.name,
            email: formDate.email,
            website: formDate.website,
            company: {
                name: formDate.companyName
            }
        })
    };

}