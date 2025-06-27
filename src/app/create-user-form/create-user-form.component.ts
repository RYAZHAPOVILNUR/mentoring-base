import { NgIf } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateUserInterface } from '../users-list/users-list.component';

interface CreateUserForm {
  name: FormControl<string | null>;
  email: FormControl<string | null>;
  website: FormControl<string | null>;
  companyName: FormControl<string | null>;
}

@Component({
  selector: 'app-create-user-form',
  standalone: true,
  imports: [ ReactiveFormsModule, NgIf ],
  templateUrl: './create-user-form.component.html',
  styleUrl: './create-user-form.component.scss'
})
export class CreateUserFormComponent {

  @Output()
  createUser = new EventEmitter<CreateUserInterface>();

  public form = new FormGroup<CreateUserForm>({
    name: new FormControl<string | null>(null, [Validators.required, Validators.minLength(3)]),
    email: new FormControl<string | null>(null, [Validators.required, Validators.email]),
    website: new FormControl<string | null>(null, [Validators.required, Validators.minLength(3)]),
    companyName: new FormControl<string | null>(null, [Validators.required, Validators.minLength(2)])
  });

  public submitForm(): void {
    if (this.form.invalid) return;

    const { name, email, website, companyName } = this.form.value;

    if (name === null|| email === null || website === null || companyName === null ||
        name === undefined || email === undefined || website === undefined || companyName === undefined
      ) return;

    const newUser: CreateUserInterface = {
      id: 0,
      name: name,
      email: email,
      website: website,
      companyName: companyName
    };
      
    this.createUser.emit(newUser);
    this.form.reset();
  };

}
