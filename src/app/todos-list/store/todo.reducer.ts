import { createReducer, on } from '@ngrx/store';
import { Todo } from '../../interfaces/todos.interface';
import { loadTodos, loadTodosSuccess, TodosActions } from './todos.actions';

const initialState: { todos: Todo[]; loading: boolean } = {
  todos: [],
  loading: false,
};

export const todoReducer = createReducer(
  initialState,
  on(loadTodos, (state) => ({ ...state, loading: true })),
  on(loadTodosSuccess, (state, { todos }) => ({
    ...state,
    loading: false,
    todos,
  })),
  on(TodosActions.set, (state, payload) => ({
    ...state,
    todos: payload.todos,
  })),
  on(TodosActions.edit, (state, payload) => ({
    ...state,
    todos: state.todos.map((todo) =>
      todo.id === payload.todo.id ? payload.todo : todo
    ),
  })),
  on(TodosActions.create, (state, payload) => ({
    ...state,
    todos: [...state.todos, payload.todo],
  })),
  on(TodosActions.delete, (state, payload) => ({
    ...state,
    todos: [...state.todos.filter((todo) => todo.id !== payload.id)],
  }))
);
