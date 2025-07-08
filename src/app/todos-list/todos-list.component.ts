import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodosApiService } from './todos-api.service';
import { AsyncPipe, NgFor } from '@angular/common';
import { TodoCardComponent } from "./todo-card/todo-card.component";
import { Todo } from './todo.interface';
import { TodosService } from './todos.service';
import { CreateTodoFormComponent } from '../create-todo-form/create-todo-form.component';
export { Todo }

@Component({
  selector: 'app-todos-list',
  standalone: true,
  imports: [NgFor, TodoCardComponent, AsyncPipe, CreateTodoFormComponent],
  templateUrl: './todos-list.component.html',
  styleUrl: './todos-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TodosListComponent {
    readonly todosApiService = inject(TodosApiService);
    readonly todosService = inject(TodosService);
    
    constructor () {
        this.todosApiService.getTodos().subscribe(
            (fetchedTodos: Todo[]) => {
                this.todosService.setTodos(fetchedTodos);
            }
        )
    }
    
    deleteTodo(id: number) {
        this.todosService.deleteTodo(id);
    }
    
    public createTodo(formData: Todo) {
        this.todosService.createTodo({
            id: new Date().getTime(),
            title: formData.title,
            userId: formData.userId,
            completed: formData.completed
        });
    }
}
