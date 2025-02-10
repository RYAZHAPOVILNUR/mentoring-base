import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { User } from '../../users.interface';
import { MatDialog } from '@angular/material/dialog';
import { EditUserDialogComponent } from '../edit-user-dialog/edit-user-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RemoveDashesPipe } from '../../pipes/remove-dashes.pipe';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [RemoveDashesPipe, MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
  changeDetection:ChangeDetectionStrategy.OnPush
})

export class UserCardComponent {
  @Input()
  user!: User;
  
  @Output()
  deleteUser = new EventEmitter();
  
  @Output()
  editUser = new EventEmitter();
  
  readonly dialog = inject(MatDialog);
  readonly snackBar = inject(MatSnackBar);
  
  openDialog(): void {
    const dialogRef = this.dialog.open(EditUserDialogComponent, {
      data: { user: this.user },
    });
    
    dialogRef.afterClosed().subscribe(editResult => {
      if (!editResult) return;
      this.editUser.emit(editResult);
      this.snackBar.open('Пользователь изменён', 'Ok', {
        duration: 2000,
      })
    });
  }
  
  onDeleteUser(userId: number) {
    this.deleteUser.emit(userId);
    this.snackBar.open('Пользователь удалён', 'Оk', {
      duration: 2000,
    })
  }
}
