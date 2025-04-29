import { AsyncPipe, NgFor } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { TodosApiService } from "../todos-api.service"; 
import { TodoCardComponent } from "./todo-card/todo-card.component";
import { TodosService } from "../todos.service";
import { CreateTodoFormService } from "../create-todo-form/create-todo-form.component";
import { Todo } from "../todos.interface";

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
    readonly todosService = inject(TodosService)

    constructor() {  
        this.todosApiService.getTodos().subscribe((response) => {
            this.todosService.setTodos(response);
        });              
    };

    deleteTodo(id: number): void {
        this.todosService.deleteTodo(id); 
    };

    public editTodo(user: Todo): void {
        this.todosService.editTodo(user)   
    }

    public createTodo(formData: Todo): void {
        this.todosService.createTodo({
            id: new Date().getTime(),
            title: formData.title,
            userId: formData.userId,
            completed: formData.completed,
        })
    };

} 
