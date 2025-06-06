import {Component, EventEmitter, inject, Input, Output} from "@angular/core";
import {MatDialog, MatDialogRef} from "@angular/material/dialog";
import {ReactiveFormsModule} from "@angular/forms";
import {MatButtonModule} from "@angular/material/button";
import {MatInputModule} from "@angular/material/input";
import {MatFormFieldModule} from "@angular/material/form-field";
import {CreateUserDialogComponent} from "../create-user-dialog/create-user-dialog.component";
import {MatSnackBar} from "@angular/material/snack-bar";
import {User} from "../users-list.component";
import {YellowDirective} from "../../directives/yellow.directive";

@Component({
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, YellowDirective],
  selector: 'create-user-button-component',
  templateUrl: 'create-user-button.component.html',
  styleUrls: ["create-user-button.component.scss"],
  standalone: true
})

export class CreateUserButtonComponent {

  private snackBar: MatSnackBar = inject(MatSnackBar);

  @Input()
  user!: User;

  @Output()
  createUser: EventEmitter<User> = new EventEmitter<User>();

  readonly dialog: MatDialog = inject(MatDialog);

  openCreateUserDialog(): void {
    const dialogRef: MatDialogRef<CreateUserDialogComponent, User> = this.dialog.open(CreateUserDialogComponent, {
      data: {user: this.user}
    });

    dialogRef.afterClosed().subscribe((createdUser: User | undefined) => {
      if (createdUser) {
        this.createUser.emit(createdUser);
      }
      this.snackBar.open(
        'Новый пользователь создан!',
        'Закрыть',
        {duration: 2000}
      );
    });
  }
}


