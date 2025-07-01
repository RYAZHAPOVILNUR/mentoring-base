import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Todo } from '../../todo.interface';

@Component({
  selector: 'app-edit-todo-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    NgIf,
    MatFormFieldModule,
    MatInputModule, 
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    MatDialogClose 
  ],
  templateUrl: './edit-todo-dialog.component.html',
  styleUrl: './edit-todo-dialog.component.scss'
})

export class EditTodoDialogComponent {
  readonly data = inject<{ todo: Todo }>(MAT_DIALOG_DATA);

  public form = new FormGroup({
    userId: new FormControl(this.data.todo.userId, [ Validators.required ]),
    title: new FormControl(this.data.todo.title, [ Validators.required ]),
    completed: new FormControl(this.data.todo.completed, [ Validators.required ])
  })

  get todoWithUpdateFields() {
    return {
      ...this.form.value,
      id: this.data.todo.id,
    };
  }

}
