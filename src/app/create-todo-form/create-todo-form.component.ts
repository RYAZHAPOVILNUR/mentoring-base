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
import { Todo } from '../todo.interface';

export function completedValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value?.trim().toLowerCase();
    if (value === 'yes' || value === 'no') {
      return null;
    };
    return { invalidCompleted: true };
  };
}

interface CreateTodoForm {
  userId: FormControl<number | null>;
  title: FormControl<string | null>;
  completed: FormControl<string | null>;
}

@Component({
  selector: 'app-create-todo-form',
  standalone: true,
  imports: [ ReactiveFormsModule, NgIf ],
  templateUrl: './create-todo-form.component.html',
  styleUrl: './create-todo-form.component.scss'
})
export class CreateTodoFormComponent {

  @Output()
  createTodo = new EventEmitter<Todo>();

  public form = new FormGroup<CreateTodoForm>({
    userId: new FormControl<number | null>(null, [Validators.required]),
    title: new FormControl<string | null>(null, [Validators.required]),
    completed: new FormControl<string | null>(null, [Validators.required, completedValidator()])
  })

    private getCompletedValue(): boolean {
    const value = this.form.value.completed?.trim().toLowerCase(); 
    return value === 'yes';
  }

  public submitForm(): void {
    if(this.form.invalid) return;

    const { userId, title } = this.form.value;

    if (userId === null || title === null || userId === undefined || title === undefined) return;

    const newTodo: Todo = {
      userId: userId,
      id: 0,
      title: title,
      completed: this.getCompletedValue()
    };

    this.createTodo.emit(newTodo);
    this.form.reset();
  }

}
