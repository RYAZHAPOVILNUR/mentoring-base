import { Component, EventEmitter, inject, Input, Output } from "@angular/core";
import { AbstractControl, 
         ReactiveFormsModule, 
         ValidatorFn,  
         ValidationErrors } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatSelectModule } from '@angular/material/select';
import { MatDialog } from "@angular/material/dialog";
import { CreateTodoDialogComponent } from "../todos-list/create-todo-dialog/create-todo-dialog.component";
import { Todo } from "../todos.interface";



export function completeValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const value = control.value?.trim().toLowerCase();
        if (value === 'да' || value === 'нет') {
            return null;
        }
        return { invalidComplete: true };
    };
}

@Component({
    selector: 'app-create-todo-form',
    templateUrl: "./create-todo-form.component.html",
    styleUrls: ['./create-todo-form.component.scss'],
    standalone: true,
    imports: [  ReactiveFormsModule, 
                MatButtonModule, 
                MatInputModule, 
                MatFormFieldModule, 
                MatIconModule, 
                MatSelectModule,
            ],
})

export class CreateTodoFormService {

    @Input()
    todo!: Todo;

    @Output() 
    public createTodo = new EventEmitter<Todo>();

    readonly dialog = inject(MatDialog)

    openDialog(): void {
        const dialogRef = this.dialog.open(CreateTodoDialogComponent, {
            data: { todo: this.todo},
        });

        dialogRef.afterClosed().subscribe((createResult: Todo | null) => {
            if (createResult) {
                this.createTodo.emit(createResult);
            }
        });
    }

}