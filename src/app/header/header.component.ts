import { NgFor, NgIf } from '@angular/common';
import { isNgTemplate } from '@angular/compiler';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AppComponent } from '../app.component';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, NgFor, RouterLink, AppComponent] ,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class AppComponent {

  title: string = 'mentoring-first-project';

  isShowCatalog = true;

  readonly headerItem1 = 'Главная';

  readonly headerItem2 = 'О компании';

  readonly headerItem3 = 'Каталог';

  // readonly headerItem1 = upperCaseHeaderItems [0];

  // readonly headerItems = ['Главная', 'О компании', 'Каталог']

//   isUpperCase = true;
  
//   readonly newPages = newPages;

  // headerItems = upperCaseHeaderItems

  // // changeMenuText() {
  // //   this.headerItems = upperCaseHeaderItems.map(
  // //     item  => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
  // //   )
    
  // //   this.isUpperCase = !this.isUpperCase
  // // }
  
}