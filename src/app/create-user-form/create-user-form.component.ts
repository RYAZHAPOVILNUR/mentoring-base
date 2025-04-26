import { Component, EventEmitter, inject, Input, Output } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { CreateUserDialogComponent } from "../users-list/create-user-dialog/create-user-dialog.component";
import { User } from "../users.interface";


@Component({
    selector: 'app-create-user-form',
    templateUrl: './create-user-form.component.html',
    styleUrl: './create-user-form.component.scss',
    standalone: true,
    imports: [  ReactiveFormsModule, 
                MatButtonModule, 
                MatInputModule, 
                MatFormFieldModule, 
                MatIconModule,
                MatDialogModule,
    ]
})

export class CreateUserFormComponent {

    @Input()
    user!: User;

    @Output() 
    public createUser = new EventEmitter<User>();

    readonly dialog = inject(MatDialog)

    openDialog(): void {
        const dialogRef = this.dialog.open(CreateUserDialogComponent, {
            data: { user: this.user},
        });

        dialogRef.afterClosed().subscribe((createResult: User | null) => {
            if (createResult) {
                this.createUser.emit(createResult);
            }
        });
    }

}