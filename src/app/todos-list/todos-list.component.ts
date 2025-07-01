import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodosApiService } from '../todos-api.service';
import { Todo } from '../todo.interface';
import { AsyncPipe, NgFor } from '@angular/common';
import { TodoCardComponent } from './todo-card/todo-card.component';
import { TodosServise } from '../todos.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CreateTodoDialogComponent } from './create-todo-dialog/create-todo-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todos-list',
  standalone: true,
  imports: [ 
    NgFor, 
    TodoCardComponent, 
    AsyncPipe, 
    MatButtonModule, 
    MatIconModule, 
    MatSnackBarModule 
  ],
  templateUrl: './todos-list.component.html',
  styleUrl: './todos-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class TodosListComponent {

  readonly todosApiService = inject(TodosApiService);
  readonly todosService = inject(TodosServise);
  readonly dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  constructor() {
    this.todosApiService.getTodos().subscribe(
      (response: Todo[]) => {
        this.todosService.setTodos(response.slice(0, 10));
      } 
    )
  };

  createTodo(todo: Todo): void {
      this.todosService.createTodos(todo)
    };

  editTodo(todo: Todo): void {
    this.todosService.editTodos(todo);
  };

  deleteTodo(id: number): void {
      this.todosService.deleteTodo(id)
  };

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateTodoDialogComponent, {
      data: { }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createTodo(result)
        this.snackBar.open('User created', 'Ok', { duration: 3000 });
      } else {
        this.snackBar.open('Cancel creation', 'Ok', { duration: 3000 });
      }
    });
  }

}
