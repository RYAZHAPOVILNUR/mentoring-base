import { NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

function aboutFunction(i: string) {
  return i;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgIf, NgFor, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})

export class HeaderComponent {
  aboutCompany = aboutFunction('О компании');
  
  isShowCatalog: boolean = false;
  
  catalogItem: string = 'Каталог'

  menuItems: string[] = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];
  
  isUpperCase: boolean = true;

  changeMenuText() {
    this.menuItems = this.menuItems.map(
      (element: string) => this.isUpperCase ? element.toLowerCase() : element.toUpperCase()
    );
    this.isUpperCase = !this.isUpperCase;
  };
};