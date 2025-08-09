import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodosApiService } from '@services/todos-api.service';
import { AsyncPipe, NgFor } from '@angular/common';
import { TodoCardComponent } from './todo-card/todo-card.component';
import { ITodo } from '@interfaces/todo.interface';
import { TodosService } from '@services/todos.service';
import { CreateTodoDialogComponent } from './create-todo-dialog/create-todo-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NotificationService } from '@notifications/notification.service';

@Component({
    selector: 'app-todos-list',
    standalone: true,
    imports: [NgFor, TodoCardComponent, AsyncPipe, MatIcon, MatButtonModule, MatSnackBarModule],
    templateUrl: './todos-list.component.html',
    styleUrls: ['./todos-list.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TodosListComponent {
    private readonly todosApiService = inject(TodosApiService);
    public readonly todosService = inject(TodosService);
    private readonly dialog = inject(MatDialog);
    private readonly snackBar = inject(MatSnackBar);
    private readonly notification = inject(NotificationService);

    public constructor() {
        this.todosApiService.getTodos().subscribe(
            (fetchedTodos: ITodo[]) => {
                this.todosService.getTodo(fetchedTodos);
            }
        );
    }

    public openDialog(): void {
        throw new Error('Method not implemented.');
    }

    public deleteTodo(id: number): void {
        this.todosService.deleteTodo(id);
    }

    public createTodo(formData: ITodo): void {
        const success = this.todosService.createTodo(formData);

        if (success) {
            this.notification.success('Задача успешно добавлена');
        } else {
            this.notification.success('Такая задача уже существует');
        }
    }

    public openCreateTodoDialog(): void {
        const dialogRef = this.dialog.open(CreateTodoDialogComponent);

        dialogRef.afterClosed().subscribe(todoResult => {
            if (todoResult) {
                this.createTodo(todoResult);
            }
        });
    }
}


