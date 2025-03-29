import {Component, inject} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {NgForOf} from "@angular/common";
import {RouterOutlet} from "@angular/router";

export interface User{
  "id": number,
  "name": string,
  "username": string,
  "email": string,
  "address": {
    "street": string,
    "suite": string,
    "city": string,
    "zipcode": string,
    "geo": {
      "lat": string,
      "lng": string
    };
  }
  "phone": string,
  "website": string,
  "company": {
    "name": string,
    "catchPhrase": string,
    "bs": string
  }
}


@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  standalone: true,
  imports: [
    NgForOf,
    RouterOutlet
  ],
  styleUrl: "./users-list.component.scss"
})
export class UsersListComponent{
  readonly apiService = inject(HttpClient);
  users:any = [];


  constructor() {
    this.apiService.get('https://jsonplaceholder.typicode.com/users').subscribe(
      (response:any) => {
        this.users = response;
        console.log('USERS: ', this.users);
      }
    )
  }

  deleteUser (id:number) {
    this.users = this.users.filter(
      // @ts-ignore
      item => item.id !== id
    )
  }
}
