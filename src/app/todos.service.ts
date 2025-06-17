import {Injectable} from "@angular/core";
import {BehaviorSubject} from "rxjs";
import { Todo } from "./todos/todos.component";

@Injectable({providedIn: 'root'})
export class TodosService {
  private todosSubject = new BehaviorSubject<Todo[]>([]);

  readonly todo$ = this.todosSubject.asObservable();

  setTodos(todos: Todo[]) {
    this.todosSubject.next(todos);
  }

  editTodo(editedTodo: Todo): void {
    this.todosSubject.next(
      this.todosSubject.value.map(
        todo => todo.id === editedTodo.id ? editedTodo : todo
      )
    )
  };

  createTodo(todo: Todo) {
    this.todosSubject.next(
      [...this.todosSubject.value, todo]
    )
  }

  deleteTodo(id: number) {
    this.todosSubject.next(
      this.todosSubject.value.filter(
        item => {
          return item.id !== id
        }
      )
    )
  }
}

