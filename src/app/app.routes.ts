import { Routes } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component';
// import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { TodosListComponent } from './todos-list/todos-list.component';
// import { FooterComponent } from './footer/footer.component';


export const routes: Routes = [
    { path: '', component: HomeComponent },

    { path: 'users', component: UsersListComponent },

    { path: 'todos', component: TodosListComponent}

];
