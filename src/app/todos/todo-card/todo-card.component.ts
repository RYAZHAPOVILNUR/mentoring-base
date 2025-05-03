import {Component, EventEmitter, Input, Output} from "@angular/core";

@Component({
  selector: "todo-card",
  templateUrl: "./todo-card.component.html",
  standalone: true,
  styleUrls: ["./todo-card.component.scss"]
})

export class TodoCardComponent {
  @Input()
  todo:any

  @Output()
  deleteTodo = new EventEmitter()

  onDeleteTodo(id: number){
    this.deleteTodo.emit(id)
  }

  getStatusText(completed: boolean): string{
    return completed
      ? ' Выполнена'
      : 'Не выполнена'
  }
}
