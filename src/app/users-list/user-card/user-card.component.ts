import {Component, EventEmitter, inject, Input, Output} from "@angular/core";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";
import {MatDialog,} from "@angular/material/dialog";
import {EditUserDialogComponent} from "../edit-user-dialog/edit-user-dialog.component";
import {DeleteUserDialogComponent} from "../delete-user-dialog/delete-user-dialog.component";
import {MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitleGroup} from "@angular/material/card";
import {MatButton} from "@angular/material/button";
import {MatList, MatListItem} from "@angular/material/list";
import {MatSnackBar} from "@angular/material/snack-bar";
import {CustomUpperCasePipe} from "../../pipes/upper-case.pipe";
import {DeleteMinusPipe} from "../../pipes/delete-minus.pipe";
import {YellowDirective} from "../../directives/yellow.directive";
import {ShadowDirective} from "../../directives/shadow.directive";

@Component({
  imports: [YellowDirective, MatCard, MatCardHeader, MatCardActions, MatCardTitleGroup, MatCardContent, MatButton, MatListItem, MatList, CustomUpperCasePipe, DeleteMinusPipe, ShadowDirective],
  selector: 'app-user-card',
  templateUrl: "./user-card.component.html",
  standalone: true,
  styleUrls: ['./user-card.component.scss']
})

export class UserCardComponent {
  @Input()
  user:any

  @Output()
  deleteUser = new EventEmitter()

  @Output()
  editUser = new EventEmitter()

  readonly dialog = inject(MatDialog);


  private snackBar = inject(MatSnackBar);

  openDialog(): void {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      data: {user: this.user}
    });

    dialogRef.afterClosed().subscribe(editedResult => {
      if (editedResult) {
        this.editUser.emit(editedResult);
      }
      this.snackBar.open(
        'Данные пользователя успешно изменены!',
        'Закрыть',
        { duration: 2000 }
      );
    });
  }

  openDeleteUserDialog(): void {
    const dialogRef = this.dialog.open(DeleteUserDialogComponent, {
      data: { id : this.user.id } as { id : number }
    });

    dialogRef.afterClosed().subscribe((deletedResult : boolean) => {
      if (deletedResult) {
        this.deleteUser.emit(deletedResult);
      }
      this.snackBar.open(
        'Пользователь успешно удалён!',
        'Закрыть',
        { duration: 2000 }
      );
    });
  }
}
