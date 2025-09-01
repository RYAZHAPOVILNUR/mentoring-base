import { createReducer, on } from '@ngrx/store';
import { TodosActions } from './todos.actions';
import { ITodo } from '@interfaces/todo.interface';

export interface ITodosState {
    todos: ITodo[];
}

const initialState: ITodosState = {
    todos: [],
};

export const todosReducer = createReducer(
    initialState,
    on(TodosActions.set, (state, { todos }) => ({
        ...state,
        todos: todos,
    })),
    on(TodosActions.edit, (state, { todo }) => ({
        ...state,
        todos: state.todos.map((u: ITodo) => (u.id === todo.id ? todo : u)),
    })),
    on(TodosActions.create, (state, { todo }) => ({
        ...state,
        todos: [...state.todos, todo],
    })),
    on(TodosActions.delete, (state, { id }) => ({
        ...state,
        todos: state.todos.filter((todo: ITodo) => todo.id !== id),
    })),
);

