import { 
    ChangeDetectionStrategy,
    Component, EventEmitter, 
    inject, 
    Input, 
    Output 
} from "@angular/core";
import { Todo } from "../../todos.interface";
import { MatIcon } from "@angular/material/icon";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { DeleteTodoDialogComponent } from "../delete-todo-dialog/delete-todo-dialog.component";
import { EditTodoDialogComponent } from "../edit-todo-dialog/edit-todo-dialog.component";
import { TruncatePipe } from "../../pipes/truncate.pipe";

@Component({
    selector: 'app-todo-card',
    templateUrl: './todo-card.component.html',
    styleUrl: './todo-card.component.scss',
    standalone: true,
    imports: [
        MatIcon, 
        MatCardModule, 
        MatButtonModule, 
        TruncatePipe
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
})

export class TodoCardComponent {

    @Input()
    public todo!: Todo
    
    @Output()
    public deleteTodo = new EventEmitter<number>()
    
    @Output()
    public editTodo = new EventEmitter<Todo>()
    
    readonly dialog = inject(MatDialog);
    
    private snackBar = inject(MatSnackBar);
    
    public openDeleteDialog(): void {
        const dialogRef = this.dialog.open(DeleteTodoDialogComponent, {
            width: '600px',
            data: {user: this.todo}
        })
       
        dialogRef.afterClosed().subscribe((result: boolean | undefined) => {
            if (result) {
                this.deleteTodo.emit(this.todo.id)
                this.snackBar.open('Todo deleted', 'Ok', {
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
        const dialogRef = this.dialog.open(EditTodoDialogComponent, {
            data: { user: this.todo }
        })
        
        dialogRef.afterClosed().subscribe((editResult) => {
            if (editResult) {
                this.editTodo.emit(editResult)
            }
        })
    }

}