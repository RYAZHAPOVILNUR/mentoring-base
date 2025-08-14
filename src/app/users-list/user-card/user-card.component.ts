import { Component, EventEmitter, inject, Input, Output } from "@angular/core";
import { IUser } from "@interfaces/user.interface";
import { MatDialog } from "@angular/material/dialog";
import { EditUserDialogComponent } from "../edit-user-dialog/edit-user-dialog.component";
import { DeleteUserDialogComponent } from "../delete-user-dialog/delete-user-dialog.component";
import { MatDialogModule } from '@angular/material/dialog';
import { NotificationService } from "@notifications/notification.service";
import { UsersService } from "@services/users.service";
import { ColorDirective } from "@directives/card-color.directive";
import { MatButtonModule } from '@angular/material/button';
import { HoverShadowDirective } from "@directives/hover-shadow.directive";
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
    selector: 'app-user-card',
    imports: [
        MatDialogModule,
        ColorDirective,
        MatButtonModule,
        HoverShadowDirective,
        MatTooltipModule
    ],
    standalone: true,
    templateUrl: './user-card.component.html',
    styleUrl: './user-card.component.scss'
})
export class UserCardComponent {
    public readonly notification = inject(NotificationService);
    public readonly dialog = inject(MatDialog);
    public readonly usersService = inject(UsersService);

    @Input()
    public user!: IUser;

    @Output()
    public deleteUser = new EventEmitter<number>();

    @Output()
    public editUser = new EventEmitter<IUser>();

    public openEditDialog(): void {
        const dialogRef = this.dialog.open(EditUserDialogComponent, {
            data: { user: this.user },
        });

        dialogRef.afterClosed().subscribe((editResult: IUser | undefined) => {
            if (editResult) {
                this.notification.edit('Пользователь успешно обновлён!');
                this.editUser.emit(editResult);
            }
        });
    }

    public openDeleteDialog(): void {
        const dialogRef = this.dialog.open(DeleteUserDialogComponent, {
            data: { user: this.user },
        });

        dialogRef.afterClosed().subscribe((deleteConfirmed: boolean | undefined) => {
            if (deleteConfirmed) {
                this.usersService.deleteUser(this.user.id);
                this.notification.delete('Пользователь успешно удалён!');
                this.deleteUser.emit(this.user.id);
            } else {
                this.notification.cancel('Удаление отменено');
            }
        });
    }
}

