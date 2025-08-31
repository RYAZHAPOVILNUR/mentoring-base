import {
	Component,
	inject,
	ViewEncapsulation,
} from '@angular/core';
import {
	FormControl,
	FormGroup,
	ReactiveFormsModule,
	Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogRef } from '@angular/material/dialog';
// import { UsersService } from '@services/users.service';
import { NotificationService } from '@notifications/notification.service';
import { IUser } from '@interfaces/user.interface';

@Component({
	selector: 'app-create-user-dialog',
	standalone: true,
	imports: [
		ReactiveFormsModule,
		MatButtonModule,
		MatInputModule,
		MatFormFieldModule,
		MatIconModule,
	],
	templateUrl: './create-user-dialog.component.html',
	styleUrl: './create-user-dialog.component.scss',
	encapsulation: ViewEncapsulation.None,
})
export class CreateUserDialogComponent {
	private readonly dialogRef = inject(MatDialogRef<CreateUserDialogComponent>);
	// private usersService = inject(UsersService);
	private notification = inject(NotificationService);

	public createUserForm = new FormGroup({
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

	// public submitForm(): void {
	// 	if (this.createUserForm.valid) {
	// 		const user = this.createUserForm.value as IUser;

	// 		const success = this.usersService.createUser(user);

	// 		if (success) {
	// 			this.notification.success('Пользователь успешно создан!');
	// 			this.dialogRef.close();
	// 		} else {
	// 			this.notification.error('Такой email уже зарегистрирован!');
	// 		}
	// 	}
	// }

	// public submitForm(): void {
	// 	if (this.createUserForm.valid) {
	// 		const user = this.createUserForm.value as IUser;
	// 		const newUserWithId = { ...user, id: Date.now() };
	// 		// const success = this.usersService.createUser(newUserWithId);

	// 		if (success) {
	// 			this.notification.success('Пользователь успешно создан!');
	// 			this.dialogRef.close(newUserWithId);
	// 		} else {
	// 			this.notification.error('Такой email уже зарегистрирован!');
	// 		}
	// 	}
	// }

	public submitForm(): void {
		if (this.createUserForm.valid) {
			const user = this.createUserForm.value as IUser;
			const newUserWithId = { ...user, id: Date.now() };

			this.notification.success('Пользователь успешно создан!');
			this.dialogRef.close(newUserWithId);
		}
	}
}

