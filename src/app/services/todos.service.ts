// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';
// import { ITodo } from '../interfaces/todo.interface';

// @Injectable({ providedIn: 'root' })
// export class TodosService {

//     private todosSubject$ = new BehaviorSubject<ITodo[]>([]);

//     public todos$ = this.todosSubject$.asObservable();

//     public setFirstTenTodos(todos: ITodo[]): void {
//         this.todosSubject$.next(todos.slice(0, 10));
//     }

//     public setTodos(todos: ITodo[]): void {
//         this.todosSubject$.next(todos);
//     }

//     public editTodo(editedTodo: ITodo): boolean {
//         const index = this.todosSubject$.value.findIndex(todo => todo.id === editedTodo.id);

//         if (index === -1) {
//             return false;
//         }

//         const updatedTodos = [...this.todosSubject$.value];
//         updatedTodos[index] = editedTodo;
//         this.todosSubject$.next(updatedTodos);
//         return true;
//     }

//     public createTodo(todo: ITodo): boolean {
//         const existingTodo = this.todosSubject$.value.find(
//             current => current.title === todo.title
//         );

//         if (existingTodo) {
//             return false;
//         }

//         this.todosSubject$.next([...this.todosSubject$.value, todo]);
//         return true;
//     } 	

//     public deleteTodo(id: number): boolean {
//         const index = this.todosSubject$.value.findIndex(todo => todo.id === id);

//         if (index === -1) {
//             return false;
//         }

//         this.todosSubject$.next(
//             this.todosSubject$.value.filter(todo => todo.id !== id)
//         );
//         return true;
//     }
// }
