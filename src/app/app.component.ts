import { NgFor, NgIf } from '@angular/common';
import { isNgTemplate } from '@angular/compiler';
import { Component, isStandalone } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';


// const func1 = (value: number) => console.log('value is:', value)


// func1(2121);


const newPages = [5, 4, 3, 2, 1]

// const headerItems = ['Главная', 'О компании', 'Каталог']
// const upperCaseHeaderItems = headerItems.map (
//   (item) => {
//     return item.toUpperCase();
//   }
// )

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, NgFor, RouterLink] ,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  title: string = 'mentoring-first-project';

  isShowCatalog = true;

  // readonly headerItem1 = upperCaseHeaderItems [0];

  readonly headerItem1 = 'Главная';

  readonly headerItem2 = 'О компании';

  readonly headerItem3 = 'Каталог';

  readonly headerItem4 = 'Пользователи';

  readonly subheaderItem1 = 'Каталог';
  
  readonly subheaderItem2 = 'Стройматериалы';

  readonly subheaderItem3 = 'Инструменты';

  readonly subheaderItem4 = 'Электрика';

  readonly subheaderItem5 = 'Интерьер и одежда';

  readonly headerMenuItem = 'О компании';

  // readonly headerItems = ['Главная', 'О компании', 'Каталог']

  // isUpperCase = true;
  
  readonly newPages = newPages;

  // headerItems = upperCaseHeaderItems

  // // changeMenuText() {
  // //   this.headerItems = upperCaseHeaderItems.map(
  // //     item  => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
  // //   )
    
  // //   this.isUpperCase = !this.isUpperCase
  // // }

  
  
}
