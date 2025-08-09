import {
	Component,
	EventEmitter,
	Output,
	ViewEncapsulation,
} from '@angular/core';
import {
	FormControl,
	FormGroup,
	ReactiveFormsModule,
	Validators,
} from '@angular/forms';
import { ICreateUser } from '@interfaces/user.interface';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';

@Component({
	selector: 'app-create-user-form',
	standalone: true,
	imports: [
		ReactiveFormsModule,
		MatButtonModule,
		MatInputModule,
		MatFormFieldModule,
		MatIconModule,
	],
	templateUrl: './create-user-form.component.html',
	styleUrl: './create-user-form.component.scss',
	encapsulation: ViewEncapsulation.None,
})
export class CreateUserFormComponent {
	@Output()
	createUser = new EventEmitter<ICreateUser>();

	public form = new FormGroup({
		id: new FormControl(),		
		name: new FormControl<string>('', [
			Validators.required,
			Validators.minLength(2),
		]),
		email: new FormControl<string>('', [
			Validators.required,
			 Validators.email
		]),
		website: new FormControl<string>('', [
			Validators.required,
			Validators.minLength(3),
		]),
		company: new FormGroup({
			name: new FormControl<string>('', [
				Validators.required,
				Validators.minLength(2),
			]),	
		})
	});

	public submitForm(): void {
		this.createUser.emit(this.form.value as unknown as ICreateUser);
		this.form.reset();
	};
};
