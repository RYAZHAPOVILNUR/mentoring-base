import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Todo } from '../../todos.interface';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-edit-todo-dialog',
  standalone: true,
  imports: [  ReactiveFormsModule,  
              MatFormFieldModule, 
              MatInputModule,
              MatButtonModule,
              MatIconModule,
              MatDialogClose,
              MatDialogModule,
              MatSelectModule
            ],
  templateUrl: './edit-todo-dialog.component.html',
  styleUrl: './edit-todo-dialog.component.scss'
})
export class EditTodoDialogComponent {

readonly data = inject<{ user: Todo }>(MAT_DIALOG_DATA);

    public form = new FormGroup({
        title: new FormControl(this.data.user.title),       
        userId: new FormControl(this.data.user.userId),
        completed: new FormControl(this.data.user.completed),
    })
  
    get todoWithUpdatedFields() {
        return {
            ...this.form.value,
            id: this.data.user.id,
        };
    };

}
