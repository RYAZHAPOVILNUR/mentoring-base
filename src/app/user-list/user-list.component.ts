import { AsyncPipe, NgFor } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { UserCardComponent } from './user-card/user-card.component';
import { ReactiveFormsModule } from '@angular/forms';
import { User } from '../interfaces/users.interface';
import { CreateEditUserFormComponent } from '../create-edit-user-form/create-edit-user-form.component';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDeletionComponent } from '../confirm-deletion/confirm-deletion.component';
import { Subject, takeUntil } from 'rxjs';
import { Store } from '@ngrx/store';
import { loadUsers, UserActions } from './store/users.actions';
import { selectUsers } from './store/users.selectors';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    NgFor,
    UserCardComponent,
    AsyncPipe,
    ReactiveFormsModule,
    MatButton,
  ],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserListComponent implements OnInit {
  readonly dialog = inject(MatDialog);
  private readonly store = inject(Store);
  users$ = this.store.select(selectUsers);

  ngOnInit(): void {
    this.store.dispatch(loadUsers());
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(CreateEditUserFormComponent, {
      data: null,
    });

    dialogRef.afterClosed().subscribe((newUser) => {
      if (dialogRef.componentInstance.createEditUserForm.valid) {
        this.store.dispatch(UserActions.create({ user: newUser }));
      }
    });
  }

  openEditDialog(user: User) {
    const dialogRef = this.dialog.open(CreateEditUserFormComponent, {
      data: user,
    });

    dialogRef.afterClosed().subscribe((userChanged) => {
      if (dialogRef.componentInstance.createEditUserForm.valid) {
        this.store.dispatch(UserActions.edit({ user: userChanged }));
      }
    });
  }

  deleteUser(id: number) {
    const dialogRef = this.dialog.open(ConfirmDeletionComponent);

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.store.dispatch(UserActions.delete({ id }));
      }
    });
  }
}
