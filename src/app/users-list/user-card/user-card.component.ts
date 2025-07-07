import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { User } from '../../user.interface';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditUserDialogComponent } from '../edit-user-dialog/edit-user-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { DeleteUserDialogComponent } from '../delete-user-dialog/delete-user-dialog.component';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CustomUpperCasePipe } from '../../pipes/upper-case.pipe';
import { RedDirective } from '../../directives/red.directive';


@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [ 
    MatCardModule, 
    MatButtonModule, 
    MatDialogModule, 
    MatSnackBarModule,
    CustomUpperCasePipe,
    RedDirective
  ],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss'
})

export class UserCardComponent { 
  @Input()
  user!: User;

  @Output()
  deleteUser = new EventEmitter<number>();

  @Output()
  editUser = new EventEmitter<User>();

  readonly dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  openDialog(): void {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      data: { user: this.user },
    })
    dialogRef.afterClosed().subscribe(editResult => {
      if (editResult) {
        this.editUser.emit(editResult)
         this.snackBar.open('User edited', 'Ok', { duration: 3000 });
      } else {
        this.snackBar.open('Cancel editing', 'Ok', { duration: 3000 });
      }
    });
  }

  openDeleteDialog(): void {
    const dialogRef = this.dialog.open(DeleteUserDialogComponent, {
      width: '600px',
      data: { user: this.user },
    })
    dialogRef.afterClosed().subscribe((result: boolean | undefined) => {
      if (result) {
        this.deleteUser.emit(this.user.id);
        this.snackBar.open('User deleted', 'Ok', { duration: 3000 });
      } else {
        this.snackBar.open('Cancel deletion', 'Ok', { duration: 3000 });
      }
    });
  }

}
