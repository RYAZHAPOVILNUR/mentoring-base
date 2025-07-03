import {Component, EventEmitter, inject, Input, Output} from "@angular/core";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";
import {LimitSymbolsPipe} from "../../pipes/limit-symbols.pipe";
import {Todo} from "../todos.component";
import {EditUserDialogComponent} from "../../users-list/edit-user-dialog/edit-user-dialog.component";
import {EditTodoDialogComponent} from "../edit-todo-dialog/edit-todo-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";

@Component({
  imports: [MatSlideToggleModule, LimitSymbolsPipe, MatButton],
  selector: "todo-card",
  templateUrl: "./todo-card.component.html",
  standalone: true,
  styleUrls: ["./todo-card.component.scss"]

})

export class TodoCardComponent {
  @Input()
  todo!: Todo;

  @Output()
  deleteTodo: EventEmitter<number> = new EventEmitter()

  @Output()
  editTodo = new EventEmitter();

  readonly dialog = inject(MatDialog);

  onDeleteTodo(id: number){
    this.deleteTodo.emit(id)
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(EditTodoDialogComponent, {
      data: {todo: this.todo}
    });

    dialogRef.afterClosed().subscribe(editedResult => {
      if (editedResult) {
        this.editTodo.emit(editedResult);
      }
    });
  }

  getStatusText(completed: boolean): string{
    return completed
      ? ' Выполнена'
      : 'Не выполнена'
  }
}
