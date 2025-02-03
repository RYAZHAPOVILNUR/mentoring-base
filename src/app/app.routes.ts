import { Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { TodosListComponent } from './todos-list/todos-list.component';
import { AdminComponent } from './admin/admin.component';
import { authAdminGuard } from './auth-admin.guard';

export const routes: Routes = [
  { path: 'users', component: UserListComponent },
  { path: 'todos', component: TodosListComponent },
  { path: 'admin', component: AdminComponent, canMatch: [authAdminGuard] },
];
