import { Component, inject, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { ICreateTodo, ITodo } from '@interfaces/todo.interface';
import { completedValidator } from 'app/create-todo-form/create-todo-form.component';

@Component({
    selector: 'app-create-todo-dialog',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatButtonModule,
        MatInputModule,
        MatFormFieldModule,
        MatIconModule,
    ],
    templateUrl: './create-todo-dialog.component.html',
    styleUrl: './create-todo-dialog.component.scss',
    encapsulation: ViewEncapsulation.None,
})
export class CreateTodoDialogComponent {
    public readonly dialogRef = inject(MatDialogRef<CreateTodoDialogComponent>);

    public formTodo = new FormGroup({
        title: new FormControl<string>('', [
            Validators.required,
            Validators.minLength(2),
        ]),
        userId: new FormControl<number | null>(null, [
            Validators.required,
            Validators.minLength(2),
        ]),
        completed: new FormControl<string>('', [
            Validators.required,
            completedValidator(),
        ]),
        id: new FormControl<number>(new Date().getTime()),
    });

    private getCompletedValue(): boolean {
        const value = this.formTodo.get('completed')?.value!.trim().toLowerCase();
        return value === 'да' ? true : false;
    }

    public submitForm(): void {
        const formValue = this.formTodo.value as ICreateTodo;
        const todo: ITodo = { ...formValue, completed: this.getCompletedValue() };
        this.dialogRef.close(todo);
        this.formTodo.reset();
    }
}

