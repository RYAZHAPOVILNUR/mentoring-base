import { createReducer, on } from "@ngrx/store";
import { TodosActions } from "./todo.actions";
import { Todo } from "../../todos.interface";


// const initialState: { todos: Todo[] } = {
//     todos: [],
// };

export interface TodosState {
    todos: Todo[];
}

const initialState: TodosState = {
    todos: [],
}

export const todoReduser = createReducer(
    initialState,
    on(TodosActions.set, (state, { todos }) => ({
        ...state,
        todos,
    })),
    on(TodosActions.edit, (state, { todo }) => ({
        ...state,
        todos: state.todos.map((t) => 
           (t.id === todo.id ? todo : t)),
    })),
    on(TodosActions.create, (state, { todo }) => ({
        ...state,
        todos: [...state.todos, todo],
    })),
    on(TodosActions.delete, (state, { id }) => ({
        ...state,
        todos: state.todos.filter((t) => t.id !== id),
    }))
);
