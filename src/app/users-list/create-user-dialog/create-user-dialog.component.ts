import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { User } from '../../users.interface';




@Component({
  selector: 'app-create-user-dialog',
  standalone: true,
  imports: [  ReactiveFormsModule, 
              MatButtonModule, 
              MatInputModule, 
              MatFormFieldModule, 
              MatIconModule,
              MatDialogModule,
              MatDialogClose, 
              FormsModule,
            ],
  templateUrl: './create-user-dialog.component.html',
  styleUrl: './create-user-dialog.component.scss'
})

export class CreateUserDialogComponent {

  user = {
    name: '',
    email: '',
    website: '',
    company: {
      name: '',
    }
  };

  constructor(private dialogRef: MatDialogRef<CreateUserDialogComponent>) {}

  save() {
    this.dialogRef.close(this.user);
  }

  readonly data = inject<User>(MAT_DIALOG_DATA);
  
  public form = new FormGroup({
    name: new FormControl('', [ Validators.required, Validators.minLength(2) ]),       
    email: new FormControl('', [ Validators.required, Validators.email ],),
    website: new FormControl('', [ Validators.required, Validators.minLength(3) ]),
    company: new FormGroup({
        name: new FormControl('', [ Validators.required, Validators.minLength(2) ]),
    })
  })

  get userWithUpdateFields() {
    return  {
      ...this.form.value,
      id: this.data.id,
    }
  }

}
