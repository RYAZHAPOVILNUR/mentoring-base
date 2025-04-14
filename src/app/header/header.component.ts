import { Component } from "@angular/core"; 
import { NgFor, NgIf } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';


const menuItems = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда']

const upperCaseMenuItems = menuItems.map(
  (item) => {
    return item.toUpperCase();
  }
)

function getMenuItem(name: string) :
string {
  return name;
}

const aboutCompany = getMenuItem('О Компании');


@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss',
    standalone: true,
    imports: [ NgIf, NgFor, RouterLink],
        }
    )
   
export class HeaderComponent {

    isShowCatalog = true; 
    isUpperCase = true;

changeMenuText() {
  this.menuItems = upperCaseMenuItems.map(
    item => this.isUpperCase ? item.toLowerCase () : item.toUpperCase()
  );
    this.isUpperCase = !this.isUpperCase;
    }

    menuItems = upperCaseMenuItems;

    readonly headerItem1 ='Главная';
    readonly aboutCompany ='О Компании';
    readonly headerItem3 ='Каталог';
    readonly header2Item1 ='Каталог';
    readonly header2Item2 ='Стройматериалы';
    readonly header2Item3 ='Инструменты';
    readonly header2Item4 ='Электрика';
    readonly header2Item5 ='Интерьер и одежда';
}        