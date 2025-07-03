import { Component, inject,} from "@angular/core";
import { AsyncPipe, NgForOf, NgIf} from "@angular/common";
import { RouterOutlet } from "@angular/router";
import { UserCardComponent } from "../users-list/user-card/user-card.component";
import { TodosApiService } from "../todos-api.service";
import { TodoCardComponent } from "./todo-card/todo-card.component";
import { createTodoFormComponent } from "../create-todo-form/create-todo-form.component";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { MatError } from "@angular/material/form-field";
import { MatSelectModule } from "@angular/material/select";
import { selectTodos } from "./store/todos.selectors";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { TodosActions } from "./store/todos.actions";

export interface Todo {
  userId: number,
  id: number,
  title: string,
  completed: boolean
}

@Component({
  imports: [
    NgForOf,
    NgIf,
    RouterOutlet,
    UserCardComponent,
    TodoCardComponent,
    AsyncPipe,
    createTodoFormComponent,
    MatSlideToggleModule,
    MatError,
    MatSelectModule,
  ],
  selector: 'app-todos-list',
  standalone: true,
  styleUrl: "todos.component.scss",
  templateUrl: 'todos.component.html'
})

export class TodosComponent{
  readonly todosApiService:TodosApiService = inject(TodosApiService);
  private readonly store:Store<any> = inject(Store);
  public readonly todo$:Observable<Todo[]> = this.store.select(selectTodos);

  constructor() {
    this.todosApiService.getTodos().subscribe(
      (response: Todo[]) => {
        this.store.dispatch(TodosActions.set({ todos: response }))
      }
    )
  }

  deleteTodo(id: number) {
    this.store.dispatch(TodosActions.delete({ id }))
  }

  editTodo(todo: any) {
    this.store.dispatch(TodosActions.edit({ todo }))
  }

  public createTodo(formData: Todo) {
    this.store.dispatch(TodosActions.create({
      todo: {
        id: new Date().getTime(),
        userId: formData.userId,
        title: formData.title,
        completed: formData.completed,
      }
    }))
  }
}

