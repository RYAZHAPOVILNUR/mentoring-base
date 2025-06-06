import {Component, EventEmitter, Input, Output} from "@angular/core";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";
import {LimitSymbolsPipe} from "../../pipes/limit-symbols.pipe";

@Component({
  imports: [MatSlideToggleModule, LimitSymbolsPipe],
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
