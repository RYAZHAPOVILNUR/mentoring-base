import {Component, EventEmitter, inject, Output} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {User} from "../users-list.component";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatButton} from "@angular/material/button";
import {MatInput} from "@angular/material/input";
import {NgIf} from "@angular/common";
import {MAT_DIALOG_DATA, MatDialogClose} from "@angular/material/dialog";
import {MatSnackBar} from "@angular/material/snack-bar";
import {YellowDirective} from "../../directives/yellow.directive";
import {reduce} from "rxjs";

@Component({
  selector: 'app-create-user-button-dialog',
  standalone: true,
  imports: [
    MatLabel,
    ReactiveFormsModule,
    MatButton,
    MatError,
    MatFormField,
    MatInput,
    NgIf,
    MatDialogClose,
    YellowDirective,

  ],
  templateUrl: './create-user-dialog.component.html',
  styleUrl: './create-user-dialog.component.scss'
})
export class CreateUserDialogComponent {

  readonly data:{ user: User } = inject<{ user: User }>(MAT_DIALOG_DATA);

  public form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.minLength(3), Validators.email]),
    website: new FormControl('', [Validators.required, Validators.minLength(3)]),
    companyName: new FormControl('', [Validators.required, Validators.minLength(3)]),
  })
}
