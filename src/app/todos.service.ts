import { Injectable } from "@angular/core";
import { Todo } from "./todos.interface";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: 'root',

})

export class TodosService {

    private todosSubject$ = new BehaviorSubject<Todo[]>([]);

    public todos$ = this.todosSubject$.asObservable();

    setTodos(todos: Todo[]) {
        this.todosSubject$.next(todos.slice(0, 10))
    }

    editTodo(editedTodo: Todo) {
        this.todosSubject$.next(
            this.todosSubject$.value.map(
                user => {
                    if (user.id === editedTodo.id) {
                        return editedTodo
                    } else {
                        return user
                    }
                }
            )
        )
    }
    
    createTodo(user: Todo) {

        const existingTodo = this.todosSubject$.value.find(
            currentElement => currentElement.title === user.title
        )

        if (existingTodo !== undefined) {
            alert('ТАКОЙ TITLE УЖЕ ЗАРЕГИСТРИРОВАН')
        } else {
            this.todosSubject$.next([...this.todosSubject$.value, user])
            alert('НОВЫЙ TITLE УСПЕШНО ДОБАВЛЕН')
        }
    }

    deleteTodo(id: number) {
        this.todosSubject$.next(
            this.todosSubject$.value.filter(
                item => {
                    return id === item.id ? false : true;
                }
            )
        )
    }
    
}
