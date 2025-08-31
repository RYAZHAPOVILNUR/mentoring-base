import { AsyncPipe, NgFor, } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, } from "@angular/core";
import { UsersApiService } from '@services/users-api.service';
import { UserCardComponent } from "./user-card/user-card.component";
import { ICreateUser, IUser } from "@interfaces/user.interface";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatDialog } from '@angular/material/dialog';
import { CreateUserDialogComponent } from "./create-user-dialog/create-user-dialog.component";
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Store } from "@ngrx/store";
import { UsersActions } from "./store/users.actions";
import { selectUsers } from "./store/users.selectors";


@Component({
	selector: 'app-users-list',
	standalone: true,
	imports: [
		NgFor,
		UserCardComponent,
		AsyncPipe,
		MatButtonModule,
		MatIconModule,
		MatSnackBarModule
	],
	templateUrl: './users-list.component.html',
	styleUrl: './users-list.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent {
	public readonly usersApiService = inject(UsersApiService);
	public readonly dialog = inject(MatDialog);
	public readonly snackBar = inject(MatSnackBar);
	private readonly store = inject(Store);
	public readonly users$ = this.store.select(selectUsers);

	constructor() {
		this.usersApiService.getUsers().subscribe(
			(response: IUser[]) => {
				this.store.dispatch(UsersActions.set({ users: response }));
			}
		);
	}

	public deleteUser(id: number) {
		this.store.dispatch(UsersActions.delete({ id }));
	}

	public editUser(user: IUser) {
		this.store.dispatch(UsersActions.edit({ user }));
	}

	public openCreateUserDialog(): void {
		const dialogRef = this.dialog.open(CreateUserDialogComponent);

		dialogRef.afterClosed().subscribe((result: ICreateUser) => {
			if (result) {
				this.store.dispatch(UsersActions.create({ user: result }));
			}
		});
	}
}

