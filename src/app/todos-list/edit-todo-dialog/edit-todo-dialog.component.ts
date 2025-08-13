import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ITodo } from '@interfaces/todo.interface';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

export function completedValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const value = String(control.value ?? '').trim().toLowerCase();
        if (value === 'да' || value === 'нет') {
            return null;
        }
        return { invalidCompleted: true };
    };
}

@Component({
    selector: 'app-edit-todo-dialog',
    standalone: true,
    imports: [
        MatDialogModule,
        MatFormField,
        MatLabel,
        MatIcon,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule
    ],
    templateUrl: './edit-todo-dialog.component.html',
    styleUrls: ['./edit-todo-dialog.component.scss']
})
export class EditTodoDialogComponent {
    public readonly editTodoData = inject<{ todo: ITodo }>(MAT_DIALOG_DATA);

    public editTodoForm = new FormGroup({
        title: new FormControl<string>(this.editTodoData.todo.title, [
            Validators.required,
            Validators.minLength(2),
        ]),
        userId: new FormControl<number | null>(this.editTodoData.todo.userId, [
            Validators.required,
            Validators.min(1),
        ]),
        completed: new FormControl<string>(
            this.editTodoData.todo.completed ? 'да' : 'нет',
            [
                Validators.required,
                completedValidator(),
            ]
        ),
        id: new FormControl<number>(this.editTodoData.todo.id),
    });

    private getCompletedValue(): boolean {
        const value = this.editTodoForm.get('completed')?.value ?? '';
        return value.trim().toLowerCase() === 'да';
    }

    public get userWithUpdatedFields(): ITodo {
        const formValue = this.editTodoForm.value;
        return {
            id: formValue.id!,
            title: formValue.title!,
            userId: formValue.userId!,
            completed: this.getCompletedValue(),
        };
    }
}


