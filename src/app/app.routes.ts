import { Routes } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component';
import { HeaderComponent } from './header/header.component';
import { HomePageComponent } from './home-page/home-page.component';
import { TodosListComponent } from './todos-list/todos-list.component';
import { AdminComponent } from './admin/admin.component';
import { adminGuard } from './admin.guard';

export const routes: Routes = [
    { path: '', component: HomePageComponent, pathMatch: 'full' },
    { path: 'users', component: UsersListComponent },
    { path: 'header', component: HeaderComponent },
    { path: 'home', component: HomePageComponent },
    { path: 'todos', component: TodosListComponent },
    { path: 'admin', component: AdminComponent, canActivate: [adminGuard] },
];
