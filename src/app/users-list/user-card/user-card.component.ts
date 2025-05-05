import { 
    ChangeDetectionStrategy, 
    Component, 
    EventEmitter, 
    inject, 
    Input, 
    Output 
} from "@angular/core";
import { User } from "../../users.interface"; 
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { EditUserDialogComponent } from "../edit-user-dialog/edit-user-dialog.component";
import { DeleteUserDialogComponent } from "../delete-user-dialog/delete-user-dialog.component";
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIcon } from "@angular/material/icon";
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from "@angular/material/button";
import { CustomUpperCasePipe } from "../../pipes/custom-upper-case.pipe";
import { RedDirective } from "../../directives/red.directive";


@Component({
    selector: 'app-user-card',
    templateUrl: './user-card.component.html',
    styleUrl: './user-card.component.scss',
    standalone: true,
    imports: [
        MatDialogModule,
        MatSnackBarModule,
        MatIcon,
        MatCardModule,
        MatButtonModule,
        CustomUpperCasePipe,
        RedDirective,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})

export class UserCardComponent {

    @Input()
    public user!: User

    @Output()
    public deleteUser = new EventEmitter<number>()

    @Output()
    public editUser = new EventEmitter<User>()

    readonly dialog = inject(MatDialog);

    private snackBar = inject(MatSnackBar);

    public openDeleteDialog(): void {
        const dialogRef = this.dialog.open(DeleteUserDialogComponent, {
         width: '600px',
         data: {user: this.user}
        })
   
        dialogRef.afterClosed().subscribe((result: boolean | undefined) => {
            if (result) {
                this.deleteUser.emit(this.user.id)
                this.snackBar.open('User deleted', 'Ok', {
                    duration: 3000
                })
            }
            else {
                this.snackBar.open('Deletion cancelled', 'Ok', {
                    duration: 3000
                })
            }
        })
    }

    openDialog(): void {
        const dialogRef = this.dialog.open<EditUserDialogComponent, { user: User }, User>(
            EditUserDialogComponent, {
                data: { user: this.user }
            }
        );
    
        dialogRef.afterClosed().subscribe((editResult) => {
            if (editResult) {
                this.editUser.emit(editResult)
            }
        })
    }

}
