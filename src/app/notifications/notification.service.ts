import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({ providedIn: 'root' })
export class NotificationService {
	constructor(private snackBar: MatSnackBar) { }

	private show(message: string, panelClass: string, duration: number = 3000) {
		const config: MatSnackBarConfig = {
			duration,
			horizontalPosition: 'center',
			verticalPosition: 'top',
			panelClass: [panelClass],
		};
		this.snackBar.open(message, 'Закрыть', config);
	}

	success(message: string) {
		this.show(`✅ ${message}`, 'snackbar-success');
	}

	error(message: string) {
		this.show(`❌ ${message}`, 'snackbar-error');
	}

	info(message: string) {
		this.show(`ℹ️ ${message}`, 'snackbar-info');
	}

	warning(message: string) {
		this.show(`⚠️ ${message}`, 'snackbar-warning');
	}

	edit(message: string) {
		this.show(`✏️ ${message}`, 'snackbar-success');
	}

	delete(message: string) {
		this.show(`🗑️ ${message}`, 'snackbar-success');
	}

	cancel(message: string  = 'Удаление отменено') {
		this.show(`🚫 ${message}`, 'snackbar-info');
	}
};
