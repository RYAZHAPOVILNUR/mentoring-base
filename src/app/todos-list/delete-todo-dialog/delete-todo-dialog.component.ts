import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Todo } from '../../todo.interface';

@Component({
  selector: 'app-delete-todo-dialog',
  standalone: true,
  imports: [ MatDialogModule, MatButtonModule],
  templateUrl: './delete-todo-dialog.component.html',
  styleUrl: './delete-todo-dialog.component.scss'
})

export class DeleteTodoDialogComponent {

  public readonly data = inject<{ todo: Todo }>(MAT_DIALOG_DATA);

}
