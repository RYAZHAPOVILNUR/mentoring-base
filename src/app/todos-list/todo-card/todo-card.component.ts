import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Todo } from '../../todo.interface';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditTodoDialogComponent } from '../edit-todo-dialog/edit-todo-dialog.component';
import { DeleteTodoDialogComponent } from '../delete-todo-dialog/delete-todo-dialog.component';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-todo-card',
  standalone: true,
  imports: [ 
    MatDialogModule, 
    MatSnackBarModule, 
    MatCardModule, 
    MatButtonModule,
    SlicePipe
  ],
  templateUrl: './todo-card.component.html',
  styleUrl: './todo-card.component.scss' 
})

export class TodoCardComponent {
  @Input()
  todo!: Todo;

  @Output()
  deleteTodo = new EventEmitter<number>()

  @Output()
  editTodo = new EventEmitter<Todo>();

  readonly dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  openDialog(): void {
    const dialogRef = this.dialog.open(EditTodoDialogComponent, {
      data: { todo: this.todo },
    });
    dialogRef.afterClosed().subscribe(todoResult => {
      if (todoResult) {
        this.editTodo.emit(todoResult)
        this.snackBar.open('Todo deleted', 'Ok', { duration: 3000})
      } {
        this.snackBar.open('Cancel deletion', 'Ok', { duration: 3000 });
      }
    });
  }

  openDeleteDialog(): void {
    const dialogRef = this.dialog.open(DeleteTodoDialogComponent, {
      width: '600px',
      data: { todo: this.todo }
    });
    dialogRef.afterClosed().subscribe((result: boolean | undefined) => {
      if (result) {
        this.deleteTodo.emit(this.todo.id)
        this.snackBar.open('Todo deleted', 'Ok', { duration: 3000})
      } else {
        this.snackBar.open('Cancel deletion', 'Ok', { duration: 3000 });
      }
    });
  }

}
