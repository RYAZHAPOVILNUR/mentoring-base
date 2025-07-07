import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RemoveDashesPipe } from '../pipes/remove-dashes.pipe';
import { YellowCartDirective } from '../directives/yellowcart.directive';

const upperCaseMenuItems = [ 
  'Каталог', 
  'Стройматериалы ', 
  'Инструменты ', 
  'Электрика', 
  'Интерьер и одежда' 
];

function menuItem (item: string) {
  return item
}

const headermMenuItem: string = menuItem('О компании')

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ 
    NgFor, 
    NgIf, 
    RouterModule, 
    CommonModule, 
    RemoveDashesPipe,
    YellowCartDirective
   ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  readonly aboutCompany: string = headermMenuItem;

  readonly headerItem1: string = 'Главная';
  readonly headerItem3: string = 'Каталог';

  isShowCatalog: boolean = !false;
  isUpperCase: boolean = true;

  menuItems: string[] = upperCaseMenuItems;
  
  today = new Date ();

  changeMenuText(): void {
    this.menuItems = upperCaseMenuItems.map(
      (item: string) => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
    )
    this.isUpperCase = !this.isUpperCase;
  }

}
