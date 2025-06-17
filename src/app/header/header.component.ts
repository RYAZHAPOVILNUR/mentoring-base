import { Component, } from "@angular/core";
import { AsyncPipe, DatePipe, NgFor, NgIf } from "@angular/common";
import { Router, RouterLink } from "@angular/router";
import { YellowDirective } from "../directives/yellow.directive";
import { MatButton } from "@angular/material/button";
import { UserService } from "../user.service";
import { MatDialog, } from "@angular/material/dialog";
import { AuthDialogComponent } from "../auth-dialog/auth-dialog.component";

const myString:string = 'О компании';

function getString(str: string) {
  return str;
}

const newString = (getString(myString));

const newPages = [5,4,3,2,1];

@Component({
  selector: "app-header",
  standalone: true,
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
  imports: [
    NgIf,
    NgFor,
    RouterLink,
    DatePipe,
    YellowDirective,
    MatButton,
    AsyncPipe,
  ]
})

export class AppHeaderComponent {

  constructor(public userService: UserService, private router: Router, private dialog: MatDialog) {
  }

  openLoginDialog(): void {
    const ref = this.dialog.open(AuthDialogComponent, {
      width: '300px',
      data: { isAdmin: this.userService.isAdmin }
    });
    ref.afterClosed().subscribe(role => {
      if (role === 'admin') {
        this.userService.loginAsAdmin();
      } else if (role === 'user') {
        this.userService.loginAsUser();
      }
    });
  }

  logout(){
    this.userService.logout();
    this.router.navigate(['/']);
  }

  headerAddonItem1 = ' Каталог ';

  headerAddonItem2 = 'Стройматериалы';

  headerAddonItem3 = 'Инструменты';

  headerAddonItem4 = 'Электрика';

  headerAddonItem5 = 'Интерьер и одежда';

  currentDate: Date = new Date();

  headerAddonItems = [this.headerAddonItem1 , this.headerAddonItem2 , this.headerAddonItem3 , this.headerAddonItem4 , this.headerAddonItem5]

  isUpperCase = true;

  changeMenuText() {
    this.headerAddonItems = this.headerAddonItems.map(
      (item) => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
    );

    this.isUpperCase = !this.isUpperCase
  }

  title = 'mentoring-first-project';

  isShowCatalog = true;

  isShowBanner:boolean = true;

  headerItem1 = 'Главная';

  readonly headerItem2 = 'О компании';

  readonly headerItem3 = 'Каталог';

  readonly headerItem4 = 'Пользователи';

  readonly headerItem5 = 'Задачи';

  readonly newString = newString;

  protected readonly newPages = newPages;

}
