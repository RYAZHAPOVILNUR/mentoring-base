import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodosApiService } from '@services/todos-api.service';
import { AsyncPipe, NgFor } from '@angular/common';
import { TodoCardComponent } from './todo-card/todo-card.component';
import { ITodo } from '@interfaces/todo.interface';
import { CreateTodoDialogComponent } from './create-todo-dialog/create-todo-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NotificationService } from '@notifications/notification.service';
import { Store } from '@ngrx/store';
import { TodosActions } from './store/todos.actions';
import { selectTodos } from './store/todos.selectors';

@Component({
	selector: 'app-todos-list',
	standalone: true,
	imports: [
		NgFor,
		TodoCardComponent,
		AsyncPipe,
		MatIcon,
		MatButtonModule,
		MatSnackBarModule
	],
	templateUrl: './todos-list.component.html',
	styleUrls: ['./todos-list.component.scss'],
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class TodosListComponent {
	private readonly todosApiService = inject(TodosApiService);
	private readonly dialog = inject(MatDialog);
	private readonly snackBar = inject(MatSnackBar);
	private readonly notification = inject(NotificationService);
	private readonly store = inject(Store);

	public readonly todos$ = this.store.select(selectTodos);

	constructor() {
		this.store.dispatch(TodosActions.load());
	}

	public deleteTodo(id: number): void {
		this.store.dispatch(TodosActions.delete({ id }));
	}

	public editTodo(todo: ITodo): void {
		this.store.dispatch(TodosActions.edit({ todo }));
	}

	public createTodo(formData: ITodo): void {
		this.store.dispatch(
			TodosActions.create({ todo: { ...formData, id: Date.now() } })
		);
		this.notification.success('Задача успешно добавлена');
	}

	public openCreateTodoDialog(): void {
		const dialogRef = this.dialog.open(CreateTodoDialogComponent);

		dialogRef.afterClosed().subscribe((todoResult: ITodo) => {
			if (todoResult) {
				this.createTodo(todoResult);
			}
		});
	}
}
