import {ChangeDetectionStrategy, Component, inject} from "@angular/core";
import {AsyncPipe, NgForOf} from "@angular/common";
import {RouterOutlet} from "@angular/router";
import {UsersApiService} from "../users-api.service";
import {UserCardComponent} from "./user-card/user-card.component";
import {TodosComponent} from "../todos/todos.component";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";
import {CreateUserButtonComponent} from "./create-user-button/create-user-button.component";
import {ShadowDirective} from "../directives/shadow.directive";
import {Store} from "@ngrx/store";
import {UsersActions} from "./store/users.actions";
import {selectUsers} from "./store/users.selectors";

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
  private readonly store = inject(Store);
  public readonly user$ = this.store.select(selectUsers);

  constructor() {
    this.usersApiService.getUsers().subscribe((response: any) => {
      this.store.dispatch(UsersActions.set({users: response}));
    });
  }

  deleteUser(id: number) {
    this.store.dispatch(UsersActions.delete({ id }));
  }

  editUser(user: any) {
    this.store.dispatch(UsersActions.edit({ user }))
  }

  public createUser(formData: any): void {
    this.store.dispatch(
      UsersActions.create({
          user: {
            id: new Date().getTime(),
            name: formData.name,
            email: formData.email,
            website: formData.website,
            company: {
              name: formData.companyName,
            }
          }
        }
      )
    )
  }
}
