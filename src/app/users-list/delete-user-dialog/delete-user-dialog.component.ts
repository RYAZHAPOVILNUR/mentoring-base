import {Component, inject} from '@angular/core';
import {MatButton} from "@angular/material/button";
import {
  MAT_DIALOG_DATA,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {User} from "../users-list.component";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-delete-user-dialog',
  standalone: true,
  imports: [
    MatButton,
    MatDialogClose,
    MatLabel,
    MatFormField,
    MatDialogTitle,
    MatDialogContent
  ],
  templateUrl: './delete-user-dialog.component.html',
})
export class DeleteUserDialogComponent {

  readonly data:{user: User} = inject<{user: User}>(MAT_DIALOG_DATA);

  private _snackBar = inject(MatSnackBar);


  message = 'Пользователь успешно удалён!';
  action  = 'Закрыть';
  openSnackBar(message: string, action: string) {
    this._snackBar.open(this.message, this.action);
  }

  readonly userId = inject<{ id:number }>(MAT_DIALOG_DATA);
  private dialogRef = inject(MatDialogRef<DeleteUserDialogComponent>)


}
