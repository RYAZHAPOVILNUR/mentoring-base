import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';



const getMenuItem = (name: string) => { return name; };

  const keepMenuItem: string = ('О компании');

  const showMenuItem: string = getMenuItem(keepMenuItem);

const newPages: number[] = [5,4,3,2,1];

const menuItems: string[] = ['О компании', 'Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, NgFor],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'mentoring-first-project';

  isShowCatalog: boolean = true;

  isShowBigBanner: boolean = true;

  isUpperCase: boolean = false;

  readonly newPages: number[] = newPages;

  readonly headeritem1: string = 'Главная';

  readonly aboutCompany: string = showMenuItem;

  readonly headeritem2: string = 'О компании';

  readonly headeritem3: string = 'Каталог';

  header2item1: string = 'Каталог';

  header2item2: string = 'Стройматериалы';

  header2item3:string = 'Инструменты';

  header2item4: string = 'Электрика';

  header2item5: string = 'Интерьер и одежда';

    menuItems: string[] = menuItems;

  changeMenuText(): void {
    this.menuItems = this.menuItems.map(
      (item: string) => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
    );
    this.isUpperCase = !this.isUpperCase;
  }
}
