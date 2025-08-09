import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogContent, MatDialogActions, MatDialogModule } from '@angular/material/dialog';
import { ITodo } from '@interfaces/todo.interface';

@Component({
	selector: 'app-delete-todo-dialog',
	standalone: true,
	imports: [MatDialogContent, MatDialogActions, MatButtonModule, ReactiveFormsModule, MatDialogModule],
	templateUrl: './delete-todo-dialog.component.html',
	styleUrl: './delete-todo-dialog.component.scss'
})
export class DeleteTodoDialogComponent {
	public readonly deleteTodoData = inject<{ todo: ITodo }>(MAT_DIALOG_DATA);
}
