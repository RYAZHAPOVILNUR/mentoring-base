import {Component, EventEmitter, inject, Input, Output} from "@angular/core";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";
import {MatDialog,} from "@angular/material/dialog";
import {EditUserDialogComponent} from "../edit-user-dialog/edit-user-dialog.component";
import {DeleteUserDialogComponent} from "../delete-user-dialog/delete-user-dialog.component";
import {MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitleGroup} from "@angular/material/card";
import {MatButton} from "@angular/material/button";
import {MatList, MatListItem} from "@angular/material/list";

@Component({
  imports: [MatSlideToggleModule, MatCard, MatCardHeader, MatCardActions, MatCardTitleGroup, MatCardContent, MatButton, MatListItem, MatList],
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

  openDialog(): void {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      data: {user: this.user}
    });

    dialogRef.afterClosed().subscribe(editedResult => {
      if (editedResult) {
        this.editUser.emit(editedResult);
      }
    });
  }

  openDeleteUserDialog(): void {
    const dialogRef = this.dialog.open(DeleteUserDialogComponent, {
      data: {id: this.user.id}
    });

    dialogRef.afterClosed().subscribe(deletedResult => {
      if (deletedResult) {
        this.deleteUser.emit(deletedResult);
      }
    });
  }

  onDeleteUser(id: number) {
    this.deleteUser.emit(id)
  }
}
