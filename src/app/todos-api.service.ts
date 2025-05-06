import {inject, Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Todo} from "./todos/todos.component";

@Injectable({providedIn: 'root'})

export class TodosApiService {
  readonly apiService = inject(HttpClient);

  getTodos(): Observable<Todo[]> {
    return this.apiService.get<Todo[]>('https://jsonplaceholder.typicode.com/todos');
  }
}
