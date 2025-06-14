
import {NgFor, NgIf} from '@angular/common';
import {Component, inject} from '@angular/core';
import {AppHeaderComponent} from "./header/header.component";
import { RouterLink, RouterOutlet} from "@angular/router";
import {MatSlideToggleModule} from "@angular/material/slide-toggle";
import {UserService} from "./user.service";

const myString:string = 'О компании';

function getString(str: string) {
  return str;
}

const newString = (getString(myString));

const newPages = [5,4,3,2,1];



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, NgFor, AppHeaderComponent, RouterOutlet, RouterLink,MatSlideToggleModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})

export class AppComponent {

   headerAddonItem1 = ' Каталог ';

   headerAddonItem2 = 'Стройматериалы';

   headerAddonItem3 = 'Инструменты';

   headerAddonItem4 = 'Электрика';

   headerAddonItem5 = 'Интерьер и одежда';

   headerAddonItems = [this.headerAddonItem1 , this.headerAddonItem2 , this.headerAddonItem3 , this.headerAddonItem4 , this.headerAddonItem5]

  isUpperCase = true;

  changeMenuText() {
  }

  title = 'mentoring-first-project';

  isShowCatalog = true;

  isShowBanner:boolean = true;

  headerItem1 = 'Главная';

  readonly headerItem2 = 'О компании';

  readonly headerItem3 = 'Каталог';

  readonly newString = newString;

  readonly headerItem4 = 'Пользователи';

  protected readonly newPages = newPages;

  constructor(public userService: UserService) {}

}

