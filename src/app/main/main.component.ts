import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';

const newPages: number[] = [5, 4, 3, 2, 1];

@Component({
  selector: 'app-main',
  imports: [NgIf, NgFor],
  standalone: true,
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})

export class MainComponent {
  title = 'mentoring-first-project';

  isShowImage: boolean = true;

  menuItems: string[] = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];

  newPages = newPages;
};
