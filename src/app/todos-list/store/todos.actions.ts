import { createAction, createActionGroup, props } from '@ngrx/store';
import { Todo } from '../../interfaces/todos.interface';

export const TodosActions = createActionGroup({
  source: 'Todos',
  events: {
    set: props<{ todos: Todo[] }>(),

    edit: props<{ todo: Todo }>(),

    create: props<{ todo: Todo }>(),

    delete: props<{ id: number }>(),
  },
});

export const loadTodos = createAction('[Todo List] Load Todos');

export const loadTodosSuccess = createAction(
  '[Todo List] Load Todos Success',
  props<{ todos: Todo[] }>()
);
