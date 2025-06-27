import { NgIf } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { 
  AbstractControl, 
  FormControl, 
  FormGroup, 
  ReactiveFormsModule, 
  ValidationErrors, 
  ValidatorFn,
  Validators 
} from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';

// export function completedValidator(): ValidatorFn {
//   return (control: AbstractControl): ValidationErrors | null => {
//     const value = control.value?.trim().toLowerCase();
//     if (value === 'yes' || value === 'no') {
//       return null;
//     };
//     return { invalidCompleted: true };
//   };
// }

@Component({
  selector: 'app-create-todo-form',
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
  templateUrl: './create-todo-form.component.html',
  styleUrl: './create-todo-form.component.scss'
})
export class CreateTodoFormComponent {

  @Output()
  createTodo = new EventEmitter();

  public form = new FormGroup({
    userId: new FormControl('', [Validators.required]),
    title: new FormControl('', [Validators.required]),
    completed: new FormControl('', [Validators.required])
  })

    private getCompletedValue(): boolean {
    const value = this.form.get('completed')?.value!.trim().toLowerCase();
    if (value === 'yes') 
      return true;
    else return false;
  }

  public submitForm(): void {
    this.createTodo.emit({ ...this.form.value, completed: this.getCompletedValue() });
    this.form.reset();
  }

}
