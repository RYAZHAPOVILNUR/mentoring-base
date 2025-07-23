import { AsyncPipe, NgFor, } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, } from "@angular/core";
import { UsersApiService } from "./users-api.service";
import { UserCardComponent } from "./user-card/user-card.component";
import { CreateUser, User } from "./user.interface";
import { UsersService } from "./users.service";
import { CreateUserFormComponent } from "../create-user-form/create-user-form.component";

@Component({
    selector: 'app-users-list',
    standalone: true,
    imports: [NgFor, UserCardComponent, AsyncPipe, CreateUserFormComponent,],    
    templateUrl: './users-list.component.html',
    styleUrl: './users-list.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent {
    readonly usersApiService = inject(UsersApiService);
    readonly usersService = inject(UsersService);
    
    constructor() {
        this.usersApiService.getUsers().subscribe(
            (response: User[]) => {
                this.usersService.setUsers(response);
            }
        )
    }
    
    deleteUser(id: number) {
    this.usersService.deleteUser(id);  
    }
     
    public createUser(formData: CreateUser) {        
        this.usersService.createUser({
            id: new Date().getTime(),
            name: formData.name,
            email: formData.email,
            website: formData.website,
            company: {
                 name: formData.companyName
            }
        });       
    }
}
