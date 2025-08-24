import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
	selector: 'app-auth',
	standalone: true,
	imports: [MatDialogModule, MatButtonModule, MatIconModule, ],
	templateUrl: './auth.component.html',
	styleUrl: './auth.component.scss',
})
export class AuthComponent {
	public readonly data = inject<{ title: string; message: string }>(MAT_DIALOG_DATA);
}



