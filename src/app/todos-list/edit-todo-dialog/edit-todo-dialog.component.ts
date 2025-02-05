import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';
import { Todo } from '../../todos.interface';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { completedValidator } from '../../create-todo-form/create-todo-form-validator.component';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-edit-todo-dialog',
  standalone: true,
  imports: [ReactiveFormsModule, MatNativeDateModule, MatInputModule, MatFormFieldModule, MatIconModule, MatDialogClose, MatButton],
  templateUrl: './edit-todo-dialog.component.html',
  styleUrl: './edit-todo-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class EditTodoDialogComponent implements OnInit {
  readonly data = inject<{todo: Todo}>(MAT_DIALOG_DATA);
  
  public form = new FormGroup({
    id: new FormControl(new Date().getTime()),
    title: new FormControl(this.data.todo.title, [Validators.required, Validators.minLength(2)]),
    userId: new FormControl(this.data.todo.userId, [Validators.required]),
    completed: new FormControl(this.data.todo.completed, [Validators.required, completedValidator])
  })
  
  get todoWithUpdatedFields() {
    return {
      ...this.form.value,
      id: this.data.todo.id,
    }
  }
  
  ngOnInit(): void {
    this.form.patchValue(this.data.todo);
  }
}
