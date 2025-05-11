import {Component, inject, Input} from "@angular/core";
import {AsyncPipe, NgForOf} from "@angular/common";
import {RouterOutlet} from "@angular/router";
import {UserCardComponent} from "../users-list/user-card/user-card.component";
import {TodosApiService} from "../todos-api.service";
import {TodoCardComponent} from "./todo-card/todo-card.component";
import {TodosService} from "../todos.service";
import {createTodoFormComponent} from "../create-todo-form/create-todo-form.component";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";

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
    TodoCardComponent,
    AsyncPipe,
    createTodoFormComponent,
    MatSlideToggleModule,
  ],
  selector: 'app-todos-list',
  standalone: true,
  styleUrl: "todos.component.scss",
  templateUrl: 'todos.component.html'
})

export class TodosComponent{
  readonly todosApiService = inject(TodosApiService);
  readonly todosService = inject(TodosService);

  constructor(){
    this.todosApiService.getTodos().subscribe(
      (response:Todo[]) => {
        this.todosService.setTodos(response);
      }
    )
  }

  deleteTodo(id:number) {
    this.todosService.deleteTodo(id);
  }

  public createTodo(formData: Todo) {
    this.todosService.createTodo({
      id: new Date().getTime(),
      userId: formData.userId,
      title: formData.title,
      completed: formData.completed,
    });
    console.log('Данные формы:',)
  }
}

