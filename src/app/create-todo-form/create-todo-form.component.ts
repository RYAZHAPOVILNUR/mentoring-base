import { NgIf } from '@angular/common';
import { Component, EventEmitter, Output, } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Todo } from '../todos-list/todo.interface';

export function completedValidator(): ValidatorFn {
	return (control: AbstractControl): ValidationErrors | null => {
		const value = control.value?.trim().toLowerCase();
		if (value === 'да' || value === 'нет') {
			return null;
		}
		return { invalidCompleted: true };
	}
}

interface CreateTodoForm {
    userId: number;
    id: number;
    title: string;
    completed: string;
}

@Component({
  selector: 'app-create-todo-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './create-todo-form.component.html',
  styleUrl: './create-todo-form.component.scss'
})
export class CreateTodoFormComponent {
	
	@Output()
	createTodo = new EventEmitter<Todo>();
	
	public formTodo = new FormGroup({
		title: new FormControl <string>('', [Validators.required, Validators.minLength(2)]),
		userId: new FormControl<number | null>( null, [Validators.required, Validators.minLength(2)]),
		completed: new FormControl<string>('', [Validators.required, completedValidator()]),
		id: new FormControl<number>(new Date().getTime()),
	});
		
	private getCompletedValue(): boolean {
		const value = this.formTodo.get('completed')?.value!.trim().toLowerCase()
		return value === 'да' ? true : false
	}
	
	public submitForm(): void {
		const formValue = this.formTodo.value as CreateTodoForm
		const todo: Todo = {  ...formValue, completed: this.getCompletedValue() }
	 	this.createTodo.emit(todo);
	 	this.formTodo.reset(); 
	}
}

