import { Routes } from '@angular/router';
import { UsersListComponent} from "./users-list/users-list.component";
import {TodosComponent} from "./todos/todos.component";
import {AdminComponent} from "./admin/admin.component";
import {AuthGuard} from "./auth.guard";

export const routes: Routes = [
  {
    path: 'users',
    component: UsersListComponent,
    pathMatch: 'full'
  },
  {
    path: 'todos',
    component: TodosComponent,
    pathMatch: 'full'
  },
  {
    path: 'admin',
    component: AdminComponent,
    pathMatch: 'full',
    canActivate: [ AuthGuard ],
  }
];

