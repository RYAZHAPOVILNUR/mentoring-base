import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { HomeComponent } from './home/home.component';
import { FooterComponent } from './footer/footer.component';


// const menuItems = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда']

// const upperCaseMenuItems = menuItems.map(
//   (item) => {
//     return item.toUpperCase();
//   }
// )

// const newPages = [5, 4, 3, 2, 1]

// function getMenuItem(name: string) :
// string {
//   return name;
// }

// const aboutCompany = getMenuItem('О Компании');


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})


export class AppComponent {
  title = 'git bash';

// isShowCatalog = true; 

// isShowImg = true;

// isUpperCase = true;

// changeMenuText() {
//   this.menuItems = upperCaseMenuItems.map(
//     item => this.isUpperCase ? item.toLowerCase () : item.toUpperCase()
//   )

//   this.isUpperCase = !this.isUpperCase;
// }

// readonly newPages = newPages;

// menuItems = upperCaseMenuItems;

// readonly headerItem1 ='Главная';

// readonly aboutCompany ='О Компании';

// readonly headerItem3 ='Каталог';

// readonly header2Item1 ='Каталог';

// readonly header2Item2 ='Стройматериалы';

// readonly header2Item3 ='Инструменты';

// readonly header2Item4 ='Электрика';

// readonly header2Item5 ='Интерьер и одежда';

}
