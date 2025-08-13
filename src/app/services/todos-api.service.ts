import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ITodo } from '../interfaces/todo.interface';

@Injectable({ providedIn: 'root' })
export class TodosApiService {
    private readonly apiService = inject(HttpClient);
    
    public getTodos(): Observable<ITodo[]> {
        return this.apiService.get<ITodo[]>('https://jsonplaceholder.typicode.com/todos');
    }
  }

