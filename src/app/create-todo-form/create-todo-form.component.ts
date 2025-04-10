import { NgIf } from "@angular/common";
import { Component, EventEmitter, Output } from "@angular/core";
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators, ValidationErrors } from "@angular/forms";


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
    styleUrl: './create-todo-form.component.scss',
    standalone: true,
    imports: [ReactiveFormsModule],
})

export class CreateTodoFormService {

    @Output()
    createTodo = new EventEmitter();

    public form = new FormGroup({
        title: new FormControl('', [Validators.required, Validators.minLength(3)]),
        userId: new FormControl('', [Validators.required]),
        complited: new FormControl('', [Validators.required, completeValidator]),
    })

    private getCompletedValue(): boolean {
        const value = this.form.get('complited')?.value!.trim().toLowerCase();
        if (value === 'да')
            return true;
        else return false;   
    }

    public submitForm(): void {

        this.createTodo.emit(this.form.value)
        this.form.reset();
    }
}