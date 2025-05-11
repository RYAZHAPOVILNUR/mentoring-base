import {Component, EventEmitter, Output} from "@angular/core";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";

@Component({
  selector: "app-create-todo-form",
  templateUrl: "./create-todo-form.component.html",
  styleUrls: ["./create-todo-form.component.scss"],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatSlideToggleModule,
  ]
})

export class createTodoFormComponent {
@Output()
createTodo:EventEmitter<any> = new EventEmitter();

public form = new FormGroup({
  userId: new FormControl(null, [Validators.required, Validators.minLength(6)]),
  title: new FormControl(null, [Validators.required, Validators.minLength(6)]),
  completed: new FormControl(null, [Validators.required]),
});

submitForm():void{
  this.createTodo.emit(this.form.value);
  this.form.reset();
}

}
