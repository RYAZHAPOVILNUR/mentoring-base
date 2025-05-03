import {ChangeDetectionStrategy, Component, inject} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {AsyncPipe, NgForOf} from "@angular/common";
import {RouterOutlet} from "@angular/router";
import {UsersApiService} from "../users-api.service";
import {UserCardComponent} from "./user-card/user-card.component";
import {TodosComponent} from "../todos/todos.component";
import {UsersService} from "../users.service";

export interface User{
  id: number,
  name: string,
  username: string,
  email: string,
  address: {
    street: string,
    suite: string,
    city: string,
    zipcode: string,
    geo: {
      lat: string,
      lng: string
    };
  }
  phone: string,
  website: string,
  company: {
    name: string,
    catchPhrase: string,
    bs: string
  }
}


@Component({
  imports: [
    NgForOf,
    RouterOutlet,
    UserCardComponent,
    TodosComponent,
    AsyncPipe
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
    this.usersApiService.getUsers().subscribe(
      (response: any) => {
        this.usersService.setUsers(response);
      }
    )
  }


  deleteUser(id: number) {
    this.usersService.deleteUser(id);
  }
}
