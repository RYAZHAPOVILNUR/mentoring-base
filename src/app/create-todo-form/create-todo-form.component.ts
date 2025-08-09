import {
	Component,
	EventEmitter,
	Output,
	ViewEncapsulation,
} from '@angular/core';
import {
	AbstractControl,
	FormControl,
	FormGroup,
	FormsModule,
	ReactiveFormsModule,
	ValidationErrors,
	ValidatorFn,
	Validators,
} from '@angular/forms';
import { ITodo, ICreateTodo } from '@interfaces/todo.interface';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';

export function completedValidator(): ValidatorFn {
	return (control: AbstractControl): ValidationErrors | null => {
		const value = control.value?.trim().toLowerCase();
		if (value === 'да' || value === 'нет') {
			return null;
		};
		return { invalidCompleted: true };
	};
};

@Component({
	selector: 'app-create-todo-form',
	standalone: true,
	imports: [
		ReactiveFormsModule,
		MatButtonModule,
		MatInputModule,
		MatIconModule,
		FormsModule,
		MatFormFieldModule,
	],
	templateUrl: './create-todo-form.component.html',
	styleUrl: './create-todo-form.component.scss',
	encapsulation: ViewEncapsulation.None,
})
export class CreateTodoFormComponent {
	@Output()
	createTodo = new EventEmitter<ITodo>();

	public formTodo = new FormGroup({
		title: new FormControl<string>('', [
			Validators.required,
			Validators.minLength(2),
		]),
		userId: new FormControl<number | null>(null, [
			Validators.required,
			Validators.minLength(2),
		]),
		completed: new FormControl<string>('', [
			Validators.required,
			completedValidator(),
		]),
		id: new FormControl<number>(new Date().getTime()),
	});

	private getCompletedValue(): boolean {
		const value = this.formTodo.get('completed')?.value!.trim().toLowerCase();
		return value === 'да' ? true : false;
	};

	public submitForm(): void {
		const formValue = this.formTodo.value as ICreateTodo;
		const todo: ITodo = { ...formValue, completed: this.getCompletedValue() };
		this.createTodo.emit(todo);
		this.formTodo.reset();
	};
};
