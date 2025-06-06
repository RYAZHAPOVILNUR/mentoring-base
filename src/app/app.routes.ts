import { Routes } from '@angular/router';
import { UsersListComponent} from "./users-list/users-list.component";
import {TodosComponent} from "./todos/todos.component";

export const routes: Routes = [
  {
    path: 'users',
    component: UsersListComponent,
    pathMatch: 'full'
  },
  {path: 'todos',
    component: TodosComponent,
    pathMatch: 'full'
  }
];

