import { AsyncPipe, NgFor } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { TodosApiService } from "../todos-api.service"; 
import { TodoCardComponent } from "./todo-card/todo-card.component";
import { TodosService } from "../todos.service";
import { CreateTodoFormService } from "../create-todo-form/create-todo-form.component";


export interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}



@Component({
    selector: 'app-todos-list',
    templateUrl: './todos-list.component.html',
    styleUrl: './todos-list.component.scss',
    standalone: true,
    imports: [NgFor, TodoCardComponent, AsyncPipe, CreateTodoFormService],
    changeDetection: ChangeDetectionStrategy.OnPush,
})

export class TodosListComponent {

    readonly todosApiService = inject(TodosApiService)
    readonly todosService = inject(TodosService)

    constructor() {

        this.todosApiService.getTodos().subscribe(
            (response: any) => {
                this.todosService.setUsers(response);
            });

        // this.todosService.todos$.subscribe((todos) => console.log(todos)) 


        
        
    }

    deleteTodo(id: number) {
        this.todosService.deleteTodo(id); 
    }

    public createTodo(formData: Todo) {
        this.todosService.createTodo({
            id: new Date().getTime(),
            title: formData.title,
            userId: formData.userId,
            completed: formData.completed,

        })
    }
}        
