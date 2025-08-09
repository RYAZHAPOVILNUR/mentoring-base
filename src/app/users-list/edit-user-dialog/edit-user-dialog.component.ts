import { Component, inject, ViewEncapsulation } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { IUser } from '@interfaces/user.interface';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
	selector: 'app-edit-user-dialog',
	standalone: true,
	imports: [MatFormFieldModule, MatInputModule, MatIconModule, ReactiveFormsModule, MatDialogModule, MatDialogClose],
	templateUrl: './edit-user-dialog.component.html',
	styleUrl: './edit-user-dialog.component.scss',
	encapsulation: ViewEncapsulation.None,
})
export class EditUserDialogComponent {
	public readonly editUserData = inject<{ user: IUser }>(MAT_DIALOG_DATA);

	public editForm = new FormGroup({
		id: new FormControl(this.editUserData.user.id),
		name: new FormControl<string>(this.editUserData.user.name, [
			Validators.required,
			Validators.minLength(2),
		]),
		email: new FormControl<string>(this.editUserData.user.email, [
			Validators.required,
			Validators.email
		]),
		website: new FormControl<string>(this.editUserData.user.website, [
			Validators.required,
			Validators.minLength(3),
		]),
		company: new FormGroup({
			name: new FormControl<string>(this.editUserData.user.company.name, [
				Validators.required,
				Validators.minLength(2),
			]),
		}),
	});

	get userWithUpdatedFields() {
		return {
			id: this.editUserData.user.id,
			...this.editForm.value,
		};
	}
}

