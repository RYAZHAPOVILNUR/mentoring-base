import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';



const getMenuItem = (name: string) => { return name; };

const keepMenuItem: string = ('О компании');

const showMenuItem: string = getMenuItem(keepMenuItem);

const newPages: number[] = [5,4,3,2,1];

const menuItems: string[] = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];


@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  
  isShowBigBanner: boolean = true;
  
  isShowCatalog: boolean = true;
  
  isUpperCase: boolean = false;
  
  readonly newPages: number[] = newPages; 

  readonly headeritem1: string = 'Главная';

  readonly aboutCompany: string = showMenuItem;

  readonly headeritem2: string = 'О компании';

  readonly headeritem3: string = 'Каталог';

  menuItems: string[] = menuItems;

  changeMenuText(): void {
    this.menuItems = this.menuItems.map(
      (item: string) => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
    );
    this.isUpperCase = !this.isUpperCase;
  }
}
