export interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}
export interface CreateTodoForm {
    userId: number;
    id: number;
    title: string;
    completed: string;
}
