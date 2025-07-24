import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogClose, } from "@angular/material/dialog";
import { MatButton } from "@angular/material/button";
import { MatError, MatFormField, MatLabel } from "@angular/material/form-field";
import { MatInput } from "@angular/material/input";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatOption } from "@angular/material/autocomplete";
import { MatSelect } from "@angular/material/select";
import { NgIf } from "@angular/common";
import { MatTooltip } from "@angular/material/tooltip";
import { Todo } from "../todos/todos.component";

export interface TodoWrapper {
  todo : Todo,
}

@Component({
  selector: 'app-edit-todo-dialog',
  standalone: true,
  imports: [
    MatButton,
    MatFormField,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    MatError,
    MatOption,
    MatSelect,
    NgIf,
    MatTooltip,
    MatDialogClose
  ],
  templateUrl: './edit-todo-dialog.component.html',
  styleUrl: './edit-todo-dialog.component.scss'
})

export class EditTodoDialogComponent {

  readonly data:{ todo: Todo } = inject<{ todo: Todo }>(MAT_DIALOG_DATA);

  public form = new FormGroup({
    name: new FormControl(this.data.todo.userId, [Validators.required, Validators.minLength(2)]),
    email: new FormControl(this.data.todo.id, [Validators.required, Validators.email]),
    website: new FormControl(this.data.todo.title, [Validators.required , Validators.minLength(3)]),
    companyName: new FormControl(this.data.todo.completed, [Validators.required])
  });

  get userWithUpdatedFields() {
    return {
      ...this.form.value,
      id: this.data.todo.id,
    };
  }

}
