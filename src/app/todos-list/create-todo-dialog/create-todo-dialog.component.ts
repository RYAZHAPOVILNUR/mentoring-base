import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Todo } from '../../todos.interface';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-create-todo-dialog',
  standalone: true,
  imports: [  ReactiveFormsModule, 
              MatButtonModule, 
              MatInputModule, 
              MatFormFieldModule, 
              MatIconModule,
              MatDialogModule,
              MatDialogClose, 
              FormsModule,
              MatSelectModule,
            ],
  templateUrl: './create-todo-dialog.component.html',
  styleUrl: './create-todo-dialog.component.scss'
})

export class CreateTodoDialogComponent {

 todo = {
    title: '',
    userId: '',
    completed: '',
  };

  constructor(private dialogRef: MatDialogRef<CreateTodoDialogComponent>) {}

  save() {
    this.dialogRef.close(this.todo);
  }

  readonly data = inject<Todo>(MAT_DIALOG_DATA);
  
  public form = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),       
    userId: new FormControl('', [Validators.required]),
    completed: new FormControl('', [Validators.required]),
  })

  get todoWithUpdateFields() {
    return  {
      ...this.form.value,
      id: this.data.id,
    }
  }

}
