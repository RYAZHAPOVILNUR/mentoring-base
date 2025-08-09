import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogModule } from '@angular/material/dialog';
import { IUser } from '@interfaces/user.interface';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
	selector: 'app-delete-user-dialog',
	standalone: true,
	imports: [MatDialogModule, ReactiveFormsModule, MatButtonModule, MatDialogActions, MatDialogContent],
	templateUrl: './delete-user-dialog.component.html',
	styleUrl: './delete-user-dialog.component.scss'
})
export class DeleteUserDialogComponent {
	public readonly deleteDialogData = inject<{ user: IUser }>(MAT_DIALOG_DATA);
}
