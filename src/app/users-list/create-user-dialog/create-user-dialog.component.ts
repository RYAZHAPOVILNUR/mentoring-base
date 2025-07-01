import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { User } from '../../user.interface';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-user-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    NgIf,
    MatFormFieldModule,
    MatInputModule, 
    MatSelectModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './create-user-dialog.component.html',
  styleUrl: './create-user-dialog.component.scss'
})

export class CreateUserDialogComponent {

  private dialogRef = inject(MatDialogRef<CreateUserDialogComponent>);

  public form = new FormGroup({
    name: new FormControl<string | null>(null, [ Validators.required, Validators.minLength(3) ]),
    email: new FormControl<string | null>(null, [ Validators.required, Validators.email ]),
    website: new FormControl<string | null>(null, [ Validators.required, Validators.minLength(3) ]),
    companyName: new FormControl<string | null>(null, [ Validators.required, Validators.minLength(2) ])
  });
  
  public submitForm(): void {
    if (this.form.invalid) {
      return;
    }
    const newUser: User = {
      id: Date.now(),
      name: this.form.value.name!,
      email: this.form.value.email!,
      website: this.form.value.website!,
      company: {
        name: this.form.value.companyName!
      }
    };
      this.dialogRef.close(newUser)
    }

}
