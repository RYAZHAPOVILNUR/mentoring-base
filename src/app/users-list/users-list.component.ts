import { AsyncPipe, NgFor, } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, } from "@angular/core";
import { UsersApiService } from '@services/users-api.service';
import { UserCardComponent } from "./user-card/user-card.component";
import { ICreateUser, IUser } from "@interfaces/user.interface";
import { UsersService } from "@services/users.service";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatDialog } from '@angular/material/dialog';
import { CreateUserDialogComponent } from "./create-user-dialog/create-user-dialog.component";
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';


@Component({
	selector: 'app-users-list',
	standalone: true,
	imports: [NgFor, UserCardComponent, AsyncPipe, MatButtonModule, MatIconModule, MatSnackBarModule],
	templateUrl: './users-list.component.html',
	styleUrl: './users-list.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent {
	public readonly usersApiService = inject(UsersApiService);
	public readonly usersService = inject(UsersService);
	public readonly dialog = inject(MatDialog);
	public readonly snackBar = inject(MatSnackBar);

	constructor() {
		this.usersApiService.getUsers().subscribe(
			(response: IUser[]) => {
				this.usersService.setUsers(response);
			}
		);
	}

	public deleteUser(id: number) {
		this.usersService.deleteUser(id);
	}

	public editUser(modalWindow: IUser) {
		this.usersService.editUser({
			...modalWindow,
			company: {
				name: modalWindow.company.name,
			}
		});
	}

	public createUser(user: ICreateUser): void {
		const newUser = { ...user, id: Date.now() };
		const created = this.usersService.createUser(newUser);
	}

	public openCreateUserDialog(): void {
		const dialogRef = this.dialog.open(CreateUserDialogComponent);

		dialogRef.afterClosed().subscribe((result: ICreateUser) => {
			if (result) {
				this.createUser(result);
			}
		});
	}
}

