import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { ITodo } from '@interfaces/todo.interface';

export const TodosActions = createActionGroup({
	source: 'todos',
	events: {
		'load': emptyProps(),
		'set': props<{ todos: ITodo[] }>(),
		'edit': props<{ todo: ITodo }>(),
		'create': props<{ todo: ITodo }>(),
		'delete': props<{ id: number }>(),
		'error': emptyProps()
	}
});

