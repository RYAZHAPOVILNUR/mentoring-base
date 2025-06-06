import {ChangeDetectionStrategy, Component, inject} from "@angular/core";
import {AsyncPipe, NgForOf} from "@angular/common";
import {RouterOutlet} from "@angular/router";
import {UsersApiService} from "../users-api.service";
import {UserCardComponent} from "./user-card/user-card.component";
import {TodosComponent} from "../todos/todos.component";
import {UsersService} from "../users.service";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";
import {CreateUserButtonComponent} from "./create-user-button/create-user-button.component";
import {ShadowDirective} from "../directives/shadow.directive";

export interface User{
  id: number,
  name: string,
  username?: string,
  email: string,
  address?: {
    street: string,
    suite: string,
    city: string,
    zipcode: string,
    geo: {
      lat: string,
      lng: string
    };
  }
  phone?: string,
  website: string,
  company: {
    name: string,
    catchPhrase?: string,
    bs?: string
  }
}


@Component({
  imports: [
    NgForOf,
    RouterOutlet,
    UserCardComponent,
    TodosComponent,
    AsyncPipe,
    MatSlideToggleModule,
    CreateUserButtonComponent,
    ShadowDirective,
  ],
  selector: 'app-users-list',
  standalone: true,
  styleUrl: "./users-list.component.scss",
  templateUrl: './users-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class UsersListComponent {
  readonly usersApiService = inject(UsersApiService);
  readonly usersService = inject(UsersService);

  constructor() {
  this.usersApiService.getUsers().subscribe((users:User[]) => this.usersService.setUsers(users));
  }
  deleteUser(id: number) {
    this.usersService.deleteUser(id);
  }

  editUser(user: any){
    this.usersService.editUser({
      ...user,
      company:{
          name:user.companyName
        }
    });
  }

  public createUser(formData: any):void {
    this.usersService.createUser({
      id: new Date().getTime(),
      name: formData.name,
      email: formData.email,
      website: formData.website,
      company:{
        name: formData.companyName,
      }
    });
  }

}
