import {Component, EventEmitter, Output} from "@angular/core";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";

@Component({
  imports:[CommonModule , ReactiveFormsModule,MatSlideToggleModule],
  selector: 'app-create-user-form',
  templateUrl: './create-user-form.component.html',
  styleUrls: ['./create-user-form.component.scss'],
  standalone: true,
})
export class CreateUserFormComponent {
  @Output()
  createUser:EventEmitter<any> = new EventEmitter();


  public form = new FormGroup({
    name: new FormControl(null, [Validators.required, Validators.minLength(2)]),
      email: new FormControl(null, [Validators.required, Validators.email]),
      website: new FormControl(null, [Validators.required , Validators.minLength(3)]),
      companyName: new FormControl(null, [Validators.required, Validators.minLength(2)]),
  });

  public submitForm():void{
    this.createUser.emit(this.form.value);
    this.form.reset();
  }
}

