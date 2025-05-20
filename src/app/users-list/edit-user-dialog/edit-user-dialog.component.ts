import {Component, inject} from "@angular/core";
import {MAT_DIALOG_DATA, MatDialogClose, MatDialogRef} from "@angular/material/dialog";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {MatError, MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {NgIf} from "@angular/common";
import {User} from "../users-list.component";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
    selector: "app-edit-user-dialog",
    templateUrl: './edit-user-dialog.component.html',
    standalone: true,
    imports: [
      MatButton,
      MatError,
      MatFormField,
      MatInput,
      MatLabel,
      NgIf,
      ReactiveFormsModule,
      MatDialogClose,
    ]
  }
)

export class EditUserDialogComponent {
  readonly data:{user: User} = inject<{user: User}>(MAT_DIALOG_DATA);

  private _snackBar = inject(MatSnackBar);


  message = 'Данные пользователя успешно изменены!';
  action  = 'Закрыть';
  openSnackBar(message: string, action: string) {
    this._snackBar.open(this.message, this.action);
  }

  public form = new FormGroup({
    name: new FormControl(this.data.user.name, [Validators.required, Validators.minLength(2)]),
    email: new FormControl(this.data.user.email, [Validators.required, Validators.email]),
    website: new FormControl(this.data.user.website, [Validators.required , Validators.minLength(3)]),
    companyName: new FormControl(this.data.user.company.name, [Validators.required])
  });

  get userWithUpdatedFields() {
    return {
      ...this.form.value,
      id: this.data.user.id,
    };
  }
}
