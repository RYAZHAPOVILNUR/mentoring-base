import { AsyncPipe, NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UsersApiService } from '../users-api.service';
import { UserCardComponent } from "./user-card/user-card.component";
import { User } from '../user.interface';
import { UsersService } from '../users.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { CreateUserDialogComponent } from './create-user-dialog/create-user-dialog.component';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [ 
    NgFor, 
    RouterModule, 
    UserCardComponent, 
    AsyncPipe, 
    MatButtonModule,
    MatIcon,
    MatSnackBarModule
  ],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class UsersListComponent {

  readonly usersApiService = inject(UsersApiService);
  readonly usersService = inject(UsersService);
  readonly dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  constructor() {
    this.usersApiService.getUsers().subscribe(
      (response: User[]) => {
        this.usersService.setUsers(response)
      }
    );
  }

  editUser(user: User): void {
    this.usersService.editUser(user)
  }

  deleteUser(id: number): void {
    this.usersService.deleteUser(id)
  }

  createUser(user: User): void {
    this.usersService.createUser(user)
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateUserDialogComponent, {
      data: { },
    })
    dialogRef.afterClosed().subscribe(editResult => {
      if (editResult) {
        this.createUser(editResult)
        this.snackBar.open('User created', 'Ok', { duration: 3000 });
      } else {
          this.snackBar.open('Cancel creation', 'Ok', { duration: 3000 });
        }
    });
  }

}
