import { createActionGroup, createAction, props } from "@ngrx/store";
import { Todo } from "../../todos.interface";

export const TodosActions = createActionGroup({
	source: 'Todos',
	events: {
		set: props<{ todos: Todo[] }>(),
		edit: props<{ todo: Todo }>(),
		create: props<{ todo: Todo }>(),
		delete: props<{ id: number }>(),
	},
});

export const loadTodos = createAction('[Todo list] Load Todos');

export const loadTodosSuccess = createAction(
	'[Todo list] Load Todos Success',
	props<{ todos: Todo[] }>()
)