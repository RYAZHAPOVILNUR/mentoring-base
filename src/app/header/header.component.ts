import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ColorHoverDirective } from '../directives/color-hover.directive';
import { AuthComponent } from '../auth/auth.component';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../user.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgFor, RouterLink, ColorHoverDirective, NgIf, AsyncPipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly dialog = inject(MatDialog);
  readonly userService = inject(UserService);
  headerItem1 = 'Главная';
  menuItems = [
    'Каталог',
    'Стройматериалы',
    'Инструменты',
    'Электрика',
    'Интерьер и одежда',
  ];
  isUpperCaseState: boolean = false;


  isUpperCase() {
    this.isUpperCaseState = !this.isUpperCaseState;

    this.menuItems = this.menuItems.map((value) =>
      this.isUpperCaseState
        ? value.toLocaleUpperCase()
        : value.toLocaleLowerCase()
    );
  }

  openDialog() {
    const dialogRef = this.dialog.open(AuthComponent);

    dialogRef.afterClosed().subscribe((user: string) => {
      if (user === 'admin') {
        this.userService.loginAsAdmin();
      } else {
        this.userService.loginAsUser();
      }
    });
  }

  logout() {
    this.userService.logout();
  }
}
