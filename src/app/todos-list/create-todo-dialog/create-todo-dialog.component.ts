import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Todo } from '../../todo.interface';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-todo-dialog',
  standalone: true,
  imports: [
      ReactiveFormsModule, 
      NgIf,
      MatFormFieldModule,
      MatInputModule, 
      MatSelectModule,
      MatIconModule,
      MatButtonModule
  ],
  templateUrl: './create-todo-dialog.component.html',
  styleUrl: './create-todo-dialog.component.scss'
})

export class CreateTodoDialogComponent {

  private dialogRef = inject(MatDialogRef<CreateTodoDialogComponent>);
  
  public form = new FormGroup({
    userId: new FormControl('', [ Validators.required ]),
    title: new FormControl('', [ Validators.required ]),
    completed: new FormControl('', [ Validators.required ])
  })
  
  private getCompletedValue(): boolean {
    const value = this.form.get('completed')?.value!.trim().toLowerCase();
    if (value === 'yes') 
      return true;
    else return false;
  }
  
  public submitForm(): void {
    if (this.form.invalid) {
      return;
    }
    const newTodo: Todo = {
      id: Date.now(),
      userId: Number(this.form.value.userId),
      title: this.form.value.title!,
      completed: this.getCompletedValue()
    }
    this.dialogRef.close(newTodo);
    this.form.reset();
  }
  
}
