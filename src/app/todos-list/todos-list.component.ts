import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TodosApiService } from '../todos-api.service';
import { AsyncPipe, NgFor } from '@angular/common';
import { TodosCardComponent } from './todos-card/todos-card.component';
// import { TodosService } from '../todos.service';
import { Observable } from 'rxjs';
import { Todo } from '../todos.interface';
import { CreateTodoFormComponent } from "../create-todo-form/create-todo-form.component";
import { selectTodos } from './store/todos.selectors';
import { Store } from '@ngrx/store';
import { TodosActions } from './store/todos.actions';

@Component({
	selector: 'app-todos-list',
	templateUrl: './todos-list.component.html',
	styleUrl: './todos-list.component.scss',
	standalone: true,
	imports: [
		NgFor, 
		TodosCardComponent, 
		AsyncPipe, 
		CreateTodoFormComponent
	],
	changeDetection: ChangeDetectionStrategy.OnPush
})

export class TodosListComponent {
	readonly todosApiService = inject(TodosApiService);
	private readonly store = inject(Store);
	public readonly todos$: Observable<Todo[]> = this.store.select(selectTodos);
	
	constructor() {
		this.todosApiService.getTodos().subscribe(
			(response: Todo[]) => {
				this.store.dispatch(TodosActions.set({todos: response.slice(0, 10)}));
			}
		)
	}
	
	public deleteTodos(id: number) {
		this.store.dispatch(TodosActions.delete({id}));
	}
	
	public editTodo(todo: Todo) {
		this.store.dispatch(TodosActions.edit({todo}));
	}
	
	public createTodo(formItem: Todo) {
		this.store.dispatch(
			TodosActions.create({
				todo: {
					id: new Date().getTime(),
					title: formItem.title,
					userId: formItem.userId,
					completed: formItem.completed,
				}
			})
		)
	}
}
