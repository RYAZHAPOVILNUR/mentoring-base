import {Component, EventEmitter, Output} from "@angular/core";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {
  MatError,
  MatFormFieldModule,
} from "@angular/material/form-field";
import {MatOption, MatSelect, MatSelectModule} from "@angular/material/select";
import {MatButton, MatButtonModule} from "@angular/material/button";
import {MatInput, MatInputModule} from "@angular/material/input";
import {NgIf} from "@angular/common";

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
createTodo:EventEmitter<any> = new EventEmitter();

public form = new FormGroup({
  userId: new FormControl(null, [Validators.required, Validators.minLength(1)]),
  title: new FormControl(null, [Validators.required, Validators.minLength(6)]),
  completed: new FormControl(null, [Validators.required]),
});

submitForm():void{
  this.createTodo.emit(this.form.value);
  this.form.reset();
}

}
