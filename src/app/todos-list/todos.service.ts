import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from './todo.interface';




@Injectable({ providedIn: 'root' })
export class TodosService {
	todosSubject = new BehaviorSubject<Todo[]> ([])
	
	setTodos(todos: Todo[]) {
		this.todosSubject.next(todos);
	}
		
	editTodo(editedTodo: Todo) { 		
		this.todosSubject.next(
			this.todosSubject.value.map(
				todo => (
					todo.id === editedTodo.id ? editedTodo : todo
				) 
			) 
		)
	}
	
	createTodo(todo: Todo) {
		this.todosSubject.next(
			[...this.todosSubject.value, todo]
		)
	}
	
	deleteTodo(id: number) {       
        this.todosSubject.next(
             this.todosSubject.value.filter(
                item => (
                    id === item.id ? false : true
                )
            )
        )
    } 	
}
