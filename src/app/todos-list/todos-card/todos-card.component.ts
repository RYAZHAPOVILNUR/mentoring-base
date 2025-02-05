import { ChangeDetectionStrategy, Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Todo } from '../../todos.interface';
import { MatDialog } from '@angular/material/dialog';
import { EditTodoDialogComponent } from '../edit-todo-dialog/edit-todo-dialog.component';

@Component({
	selector: 'app-todos-card',
	standalone: true,
	imports: [],
	templateUrl: './todos-card.component.html',
	styleUrl: './todos-card.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush
})

export class TodosCardComponent {
	@Input()
	todo!: Todo;
	
	@Output()
	deleteTodo = new EventEmitter();
	
	@Output()
	editTodo = new EventEmitter();
	
	readonly dialog = inject(MatDialog);
	
	openDialog(): void {
		const dialogRef = this.dialog.open(EditTodoDialogComponent, {
			data: { todo: this.todo},
		});
		
		dialogRef.afterClosed().subscribe(editResult => {
			if (!editResult) return;
			this.editTodo.emit(editResult);
		})
	}
	
	onDeleteTodo(todoId: number) {
		this.deleteTodo.emit(todoId);
	}
}
