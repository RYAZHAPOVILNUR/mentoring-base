import {Component, inject} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {NgForOf} from "@angular/common";
import {RouterOutlet} from "@angular/router";
import {UsersApiService} from "../users-api.service";
import {UserCardComponent} from "./user-card/user-card.component";
import {TodosComponent} from "../todos/todos.component";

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
    TodosComponent
  ],
  selector: 'app-users-list',
  standalone: true,
  styleUrl: "./users-list.component.scss",
  templateUrl: './users-list.component.html'
})

export class UsersListComponent{
  readonly usersApiService = inject(UsersApiService);
  users: User [] = [];


  constructor() {
    this.usersApiService.getUsers().subscribe(
      (response:any) => {
        this.users = response;
        console.log('USERS: ', this.users);
      }
    )
  }

  deleteUser (id:number) {
    this.users = this.users.filter(
      item => {
        if (id === item.id){
          return false
        } else {
          return true;
        }
      }
    )
  }
}
