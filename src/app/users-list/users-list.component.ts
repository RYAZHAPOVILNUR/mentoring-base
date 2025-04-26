import { AsyncPipe, NgFor } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { UsersApiService } from "../users-api.service";
import { UserCardComponent } from "./user-card/user-card.component";
import { UsersService } from "../users.service";
import { CreateUserFormComponent } from "../create-user-form/create-user-form.component";
import { CreateUser, User } from "../users.interface";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatDialogModule } from "@angular/material/dialog";

@Component({
    selector: 'app-users-list',
    templateUrl: './users-list.component.html',
    styleUrl: './users-list.component.scss',
    standalone: true,
    imports: [  NgFor,
                UserCardComponent,
                AsyncPipe,
                CreateUserFormComponent, 
                MatButtonModule,
                MatIconModule,
                MatDialogModule, 
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})

export class UsersListComponent {

    readonly usersApiService = inject(UsersApiService);

    readonly usersService = inject(UsersService);

    constructor() {
        this.usersApiService.getUsers().subscribe((response) => {
            this.usersService.setUsers(response)
        })   
    }

    public deleteUser(id: number): void {
        this.usersService.deleteUser(id)
    }

    public editUser(user: User): void {
        this.usersService.editUser(user)   
    }


    public createUser(user: CreateUser): void {
        this.usersService.createUser ({
            id: new Date().getTime(),
            name: user.name,
            email: user.email,
            website: user.website,
            company: {
                name: user.company.name
            }
        })
    }

}
