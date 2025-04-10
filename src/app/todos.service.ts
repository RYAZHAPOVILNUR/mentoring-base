import { Injectable } from "@angular/core";
import { Todo } from "./todos-list/todos-list.component";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: 'root',

})

export class TodosService {

    private todosSubject$ = new BehaviorSubject<Todo[]>([]);
    todos$ = this.todosSubject$.asObservable();

    setUsers(user: Todo[]) {
        this.todosSubject$.next(user);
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
            this.todosSubject$.next([...this.todosSubject$.value, user]);
            alert('НОВЫЙ TITLE УСПЕШНО ДОБАВЛЕН')
        }


        // this.todosSubject$.next([...this.todosSubject$.value, user])
     }

    deleteTodo(id: number) {
        this.todosSubject$.next(
            this.todosSubject$.value.filter(
                item => {
                    if (id === item.id) {
                        return false
                    } else {
                        return true
                    }
                }
            )
        )
     }
    

}