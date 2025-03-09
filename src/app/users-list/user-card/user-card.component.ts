import { Component, EventEmitter, inject, Input, Output } from "@angular/core";
import {MatDialog} from '@angular/material/dialog';
import { EditUserDialogComponent } from "../edit-user-dialog/edit-user-dialog.component";
import {MatDialogModule} from '@angular/material/dialog';
import { DeleteUserDialogComponent } from "../delete-user-dialog/delete-user-dialog.component";
import { User } from "../users-list.component";
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';

@Component({
    selector: 'app-user-card',
    templateUrl: './user-card.component.html',
    styleUrl: './user-card.component.scss',
    standalone: true,
    imports: [MatDialogModule, MatSnackBarModule]
})
export class UserCardComponent {
    @Input()
    user: any;

    @Output()
    deliteUser = new EventEmitter<number>();

    @Output()
    editUser = new EventEmitter<User>();

    readonly dialog = inject(MatDialog);

    private _snackBar = inject(MatSnackBar);

    public openDeleteDialog(): void {
      const dialogRef = this.dialog.open(DeleteUserDialogComponent, {
        width: "600px",
        data: { user: this.user }
      });
  
      dialogRef.afterClosed().subscribe((result: boolean | undefined) => {
        console.log('The dialog was closed');
        if (result) {
          this.deliteUser.emit(this.user.id);
          this._snackBar.open('Пользователь успешно удален', 'OK', {
            duration: 3000,
          })
        }
      });
    }

    public openDialog(): void {
        const dialogRef = this.dialog.open(EditUserDialogComponent, {
          data: { user: this.user },
        });
    
        dialogRef.afterClosed().subscribe((editResult) => {
          if (editResult) {
          this.editUser.emit(editResult);
          this._snackBar.open('Пользователь успешно отредактирован', 'OK', {
            duration: 3000,
          });
          }
        });
    }

    onDeleteUser(userId: number) {
        this.deliteUser.emit(userId)
    }
}