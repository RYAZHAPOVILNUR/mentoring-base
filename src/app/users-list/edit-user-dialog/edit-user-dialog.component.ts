import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { User } from '../../user.interface';
import {MatTooltipModule} from '@angular/material/tooltip';

@Component({
  selector: 'app-edit-user-dialog',
  standalone: true,
  imports: [ 
    ReactiveFormsModule,
    NgIf,
    MatFormFieldModule,
    MatInputModule, 
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    MatDialogClose,
    MatTooltipModule  
  ],
  templateUrl: './edit-user-dialog.component.html',
  styleUrl: './edit-user-dialog.component.scss'
})

export class EditUserDialogComponent {
  readonly data = inject<{ user: User }>(MAT_DIALOG_DATA);

  public form = new FormGroup({
    name: new FormControl(this.data.user.name, [ Validators.required, Validators.minLength(3) ]),
    email: new FormControl(this.data.user.email, [ Validators.required, Validators.email ]),
    website: new FormControl(this.data.user.website, [ Validators.required, Validators.minLength(3) ]),
    companyName: new FormControl(this.data.user.company.name, 
      [ Validators.required, Validators.minLength(2) ])
  });

  get userWithUpdateFields() {
    return {
      id: this.data.user.id,
    name: this.form.value.name!,
    email: this.form.value.email!,
    website: this.form.value.website!,
    company: {
      name: this.form.value.companyName!
    }};
  }

}
