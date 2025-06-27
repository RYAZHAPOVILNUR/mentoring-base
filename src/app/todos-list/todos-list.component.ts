import { Component, inject } from '@angular/core';
import { TodosApiService } from './todos-api.service';
import { NgFor } from '@angular/common';
import { TodoCardComponent } from "./todo-card/todo-card.component";
import { User } from '../users-list/users-list.component';

export interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

@Component({
  selector: 'app-todos-list',
  standalone: true,
  imports: [NgFor, TodoCardComponent],
  templateUrl: './todos-list.component.html',
  styleUrl: './todos-list.component.scss'
})
export class TodosListComponent {
    readonly todosApiService = inject(TodosApiService);
    
    todos: Todo[] = [];
    
    constructor () {
        this.todosApiService.getTodos().subscribe(
            (fetchedTodos: Todo[]) => {
                this.todos = fetchedTodos;
            }
        )
    }
    
    deleteTodo(id: number) {
        this.todos = this.todos.filter((todo: Todo) => todo.id !== id);
    }
}
