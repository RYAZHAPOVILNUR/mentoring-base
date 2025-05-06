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

  editTodo(editedTodo: Todo) {
    this.todosSubject.next(
      this.todosSubject.value.map(
        (todo:Todo) =>{
          if (todo.id !== editedTodo.id){
            return editedTodo;
          } else {
            return todo;
          }
        }
      )
    )
  }

  createTodo(todo: Todo) {
    this.todosSubject.next(
      [...this.todosSubject.value, todo]
    )
  }

  deleteTodo(id: number) {
    this.todosSubject.next(
      this.todosSubject.value.filter(
        (item: Todo):boolean   => {
          if (id === item.id) {
            return false
          } else {
            return true;
          }
        }
      )
    )
  }
}

