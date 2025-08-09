import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { ITodo } from '@interfaces/todo.interface';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DeleteTodoDialogComponent } from '../delete-todo-dialog/delete-todo-dialog.component';
import { NotificationService } from '@notifications/notification.service';
import { EditTodoDialogComponent } from '../edit-todo-dialog/edit-todo-dialog.component';
import { TodosService } from '@services/todos.service';

@Component({
    selector: 'app-todo-card',
    standalone: true,
    imports: [MatDialogModule],
    templateUrl: './todo-card.component.html',
    styleUrl: './todo-card.component.scss',
})
export class TodoCardComponent {
    public readonly notification = inject(NotificationService);
    public readonly dialog = inject(MatDialog);
    public readonly todosService = inject(TodosService);

    @Input()
    public todo!: ITodo;

    @Output()
    public deleteTodo = new EventEmitter<number>();

    @Output()
    public editTodo = new EventEmitter<ITodo>();

    public openEditDialog(): void {
        const dialogRef = this.dialog.open(EditTodoDialogComponent, {
            data: { todo: this.todo },
        });

        dialogRef.afterClosed().subscribe((editResult: ITodo | undefined) => {
            if (editResult) {
                const success = this.todosService.editTodo(editResult);

                if (success) {
                    this.notification.edit('Задача успешно обновлена!');
                    this.editTodo.emit(editResult);
                } else {
                    this.notification.error('Задача не найдена!');
                }
            }
        });
    }

    public openDeleteDialog(): void {
        const dialogRef = this.dialog.open(DeleteTodoDialogComponent, {
            data: { todo: this.todo },
        });

        dialogRef.afterClosed().subscribe((deleteConfirmed: boolean | undefined) => {
            if (deleteConfirmed) {
                const success = this.todosService.deleteTodo(this.todo.id);

                if (success) {
                    this.notification.delete('Задача успешно удалена!');
                    this.deleteTodo.emit(this.todo.id);
                } else {
                    this.notification.error('Задача не найдена!');
                }
            } else {
                this.notification.cancel();
            }
        });
    }
}


