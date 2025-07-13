import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Todo } from './todo.interface';

@Injectable({ providedIn: 'root' })
export class TodosService {
	private todosSubject = new BehaviorSubject<Todo[]> ([]);
	public todos$ = this.todosSubject.asObservable();
	
	setTodos(todos$: Todo[]) {
		this.todosSubject.next(todos$);
	}
	
	editTodo(editedTodo: Todo) {
        const updatedTodos = this.todosSubject.value.map(
            (todo: Todo) => todo.id === editedTodo.id ? editedTodo : todo
        );
        
        this.todosSubject.next(updatedTodos);
    }
	
	createTodo(todo: Todo) {
        const existingTodo: Todo | undefined = this.todosSubject.value.find(
            (currentElement: Todo) => currentElement.title === todo.title
        );
        
        if(existingTodo !== undefined) {
            alert('Такая задача уже зарегистрирована!');
        } else {
            this.todosSubject.next([...this.todosSubject.value, todo]);
            alert('Новая задача успешно добавлена!');
        }
	}
	
	deleteTodo(id: number) {       
        this.todosSubject.next(
             this.todosSubject.value.filter(
                (todo: Todo) => (
                    id === todo.id ? false : true
                )
            )
        )
    } 	
}
