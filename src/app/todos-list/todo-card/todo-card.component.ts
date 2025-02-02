import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { Todo } from '../../interfaces/todos.interface';
import { SliceTextPipe } from '../../pipes/slice-text.pipe';

@Component({
  selector: 'app-todo-card',
  standalone: true,
  imports: [SliceTextPipe],
  templateUrl: './todo-card.component.html',
  styleUrl: './todo-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoCardComponent {
  @Input() todo!: Todo;
  @Output() deleteTodo = new EventEmitter<number>();
  @Output() editTodo = new EventEmitter<Todo>();

  onDelete() {
    this.deleteTodo.emit(this.todo.id);
  }

  onEdit() {
    this.editTodo.emit(this.todo);
  }
}
