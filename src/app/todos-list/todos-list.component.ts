import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { TodoCardComponent } from './todo-card/todo-card.component';
import { AsyncPipe, NgFor } from '@angular/common';
import { CreateEditTodoFormComponent } from '../create-edit-todo-form/create-edit-todo-form.component';
import { MatDialog } from '@angular/material/dialog';
import { Todo } from '../interfaces/todos.interface';
import { MatButton } from '@angular/material/button';
import { Subject, takeUntil } from 'rxjs';
import { Store } from '@ngrx/store';
import { loadTodos, TodosActions } from './store/todos.actions';
import { selectTodos } from './store/todos.selectors';

@Component({
  selector: 'app-todos-list',
  standalone: true,
  imports: [TodoCardComponent, NgFor, AsyncPipe, MatButton],
  templateUrl: './todos-list.component.html',
  styleUrl: './todos-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodosListComponent implements OnInit {
  private readonly store = inject(Store);
  readonly dialog = inject(MatDialog);
  todos$ = this.store.select(selectTodos);

  ngOnInit(): void {
    this.store.dispatch(loadTodos());
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(CreateEditTodoFormComponent, {
      data: null,
    });

    dialogRef.afterClosed().subscribe((newTodo) => {
      if (dialogRef.componentInstance.createEditTodoForm.valid) {
        this.store.dispatch(TodosActions.create({ todo: newTodo }));
      }
    });
  }

  openEditDialog(todo: Todo) {
    const dialogRef = this.dialog.open(CreateEditTodoFormComponent, {
      data: todo,
    });

    dialogRef.afterClosed().subscribe((todoChanged) => {
      if (dialogRef.componentInstance.createEditTodoForm.valid) {
        this.store.dispatch(TodosActions.edit({ todo: todoChanged }));
      }
    });
  }

  deleteTodo(id: number) {
    this.store.dispatch(TodosActions.delete({ id }));
  }
}
