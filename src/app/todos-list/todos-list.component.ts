import { AsyncPipe, NgFor } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { TodosApiService } from "../todos-api.service"; 
import { TodoCardComponent } from "./todo-card/todo-card.component";
import { CreateTodoFormService } from "../create-todo-form/create-todo-form.component";
import { Todo } from "../todos.interface";
import { Store } from "@ngrx/store";
import { TodosActions } from "./store/todo.actions";
import { selectTodos } from "./store/todos.selectors";
import { map } from "rxjs";

@Component({
    selector: 'app-todos-list',
    templateUrl: './todos-list.component.html',
    styleUrl: './todos-list.component.scss',
    standalone: true,
    imports: [
        NgFor, 
        TodoCardComponent, 
        AsyncPipe, 
        CreateTodoFormService
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})

export class TodosListComponent {

    readonly todosApiService = inject(TodosApiService)
    private readonly store = inject(Store);
    public readonly todos$ = this.store.select(selectTodos).pipe(
        map((todos) => todos.slice(0, 10))
    );

    constructor() {  
        this.todosApiService.getTodos().subscribe((response: Todo[]) => {
            this.store.dispatch(TodosActions.set({ todos: response }));
        });              
    };

    deleteTodo(id: number): void {
        this.store.dispatch(TodosActions.delete({ id }));
    };

    public editTodo(user: Todo): void {
        this.store.dispatch(TodosActions.edit({ todo: user }))
    }

    public createTodo(formData: Todo): void {
        this.store.dispatch(TodosActions.create({
            todo: {
                id: new Date().getTime(),
                title: formData.title,
                userId: formData.userId,
                completed: formData.completed,
            },
        }));
    };

} 
