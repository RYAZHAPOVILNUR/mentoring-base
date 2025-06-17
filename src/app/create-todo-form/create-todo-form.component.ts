import { Component, EventEmitter, Output } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatError,MatFormFieldModule } from "@angular/material/form-field";
import { MatSelect, MatSelectModule} from "@angular/material/select";
import { MatButtonModule} from "@angular/material/button";
import { MatInputModule} from "@angular/material/input";
import { NgIf } from "@angular/common";
import { Todo } from "../todos/todos.component";

@Component({
  selector: "app-create-todo-form",
  templateUrl: "./create-todo-form.component.html",
  styleUrls: ["./create-todo-form.component.scss"],
  standalone: true,
  imports: [
    NgIf,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSelect,
    MatError,
  ]
})

export class createTodoFormComponent {

  @Output()
  createTodo = new EventEmitter();

  public form = new FormGroup({
    userId: new FormControl(null, [Validators.required, Validators.minLength(1)]),
    title: new FormControl(null, [Validators.required, Validators.minLength(6)]),
    completed: new FormControl(null, [Validators.required]),
  });

  submitForm(): void {
    this.createTodo.emit(this.form.value);
    this.form.reset();
  }
}
