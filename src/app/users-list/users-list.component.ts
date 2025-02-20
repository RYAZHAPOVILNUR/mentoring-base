import { AsyncPipe, NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UsersApiService } from '../users-api.service';
import { UserCardComponent } from './user-card/user-card.component';
import { Observable } from 'rxjs';
import { User } from '../users.interface';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CreateUserDialogComponent } from '../create-user-dialog/create-user-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { HoverShadowDirective } from '../directives/hover-shadow.directive';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Store } from '@ngrx/store';
import { UsersActions } from './store/users.actions';
import { selectUsers } from './store/users.selectors';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss',
  standalone: true,
  imports: [
    NgFor,
    UserCardComponent,
    AsyncPipe,
    MatButtonModule,
    MatIconModule,
    HoverShadowDirective,
    MatTooltipModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class UsersListComponent {
  readonly usersApiService = inject(UsersApiService);
  readonly dialog = inject(MatDialog);
  private readonly store = inject(Store);
  public readonly users$: Observable<User[]> = this.store.select(selectUsers); 
  
  constructor() {
    this.usersApiService.getUsers().subscribe((response: User[]) => {
      this.store.dispatch(UsersActions.set({users: response}));
    });
  }

  public deleteUser(id: number) {
    this.store.dispatch(UsersActions.delete({id}));
  }

  public editUser(user: User) {
    this.store.dispatch(UsersActions.edit({user}));
  }

  public createUser(formData: User) {
    this.store.dispatch(
      UsersActions.create({
        user: {
          id: new Date().getTime(),
          name: formData.name,
          email: formData.email,
          website: formData.website,
          phone: formData.phone,
          company: {
            name: formData.name,
          },
        }
      }))
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(CreateUserDialogComponent, {
      data: { user: null },
    });

    dialogRef.afterClosed().subscribe((editResult) => {
      if (!editResult) return;
      this.createUser(editResult);
    });
  }
}
