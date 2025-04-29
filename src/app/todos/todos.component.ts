import {Component, inject, Input} from "@angular/core";
import {NgForOf} from "@angular/common";
import {RouterOutlet} from "@angular/router";
import {UserCardComponent} from "../users-list/user-card/user-card.component";
import {TodosApiService} from "../todos-api.service";
import {TodoCardComponent} from "./todo-card/todo-card.component";

export interface Todo {
  userId: number,
  id: number,
  title: string,
  completed: boolean
}


@Component({
  imports: [
    NgForOf,
    RouterOutlet,
    UserCardComponent,
    TodoCardComponent
  ],
  selector: 'app-todos-list',
  standalone: true,
  styleUrl: "todos.component.scss",
  templateUrl: 'todos.component.html'
}) // тут мы создали компонент и подключили его составные части?

export class TodosComponent{
  readonly todosApiService = inject(TodosApiService);
  todos: Todo [] = []; // вот тут не понятно

  constructor(){
    this.todosApiService.getTodos().subscribe(
      (response:any) => {
        this.todos = response;
        console.log('TODOS', this.todos)
      }
    )
  }

  deleteTodo(id:any) { //почему указали тип any, а не число?
    this.todos = this.todos.filter(
      todo => {
        if (id === todo.id){
          return false;
        } else {
          return true;
        }
      }
    )
  }
}

