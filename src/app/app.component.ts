import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

const newPages: number[] = [5, 4, 3, 2, 1];

const menuItems: string[] = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];

const upperCaseMenuItems: string[] = menuItems.map(
  (element: string) => {
    return element.toUpperCase();
  }
);

function aboutFunction(i: string) {
  return i;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, NgFor],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  title = 'mentoring-first-project';

  catalogItem: string = 'Каталог';

  isShowCatalog: boolean = false;

  isShowImage: boolean = true;

  newPages = newPages;

  menuItems: string[] = upperCaseMenuItems;

  isUpperCase: boolean = true;

  aboutCompany = aboutFunction('О комании')

  changeMenuText() {
    this.menuItems = upperCaseMenuItems.map(
      (element: string) => {
        if (this.isUpperCase) {
          return element.toLowerCase();
        } else {
          return element.toUpperCase();
        }
      });
    this.isUpperCase = !this.isUpperCase;
  }
};