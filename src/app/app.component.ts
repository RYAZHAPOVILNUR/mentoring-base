import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// 


// () => console.log('что-то там...')

// () => {
// 	{
// 		console.log('123123');
// 		console.log('123123');
// 		console.log('123123');
// 		console.log('123123');
// 	}
// }


// const blanc = (name:string, surname:string) => console.log('Ваше имя:', name, 'Ваше фамилия:', surname);
// blanc('Nakir', 'Tarhoev')

// const shopping = (name: string, item1: string, item2: string, item3: string, prise: [number, number, number]) => {
// 	return name + ' - Пошел в магазине' + 'Купил сначало - ' + item1 + 'Затем - ' + item2 + 'И еще купил - ' + item3;
// }
// const ShoppingResult = shopping('Nakir', 'хлеб', 'молоко', 'мясо', [30, 50, 250]);
// console.log(ShoppingResult);

// const array = ['string', 'string2', 'ssss', 'ssss1', 'ssss2', 'ssss3'];

// array.forEach(
// 	(name) => {
// 		console.log('Значение:', name);
// 	}
// )


// console.log(array[0])
// console.log(array[1])
// console.log(array[2])
// console.log(array[3])
// console.log(array[4])

// 

const finctionAboutCompany = (string: string) => {
	return string;
}
const finctionAboutResult = finctionAboutCompany('О компании');
console.log(finctionAboutResult);

const newPages = [5, 4, 3, 2, 1];

const menuItems = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];
const upperCaseMenuItems = menuItems.map(
	(item) => {
		return item.toUpperCase();
	}
)
console.log(upperCaseMenuItems);

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [RouterOutlet, NgIf, NgFor],
	templateUrl: './app.component.html',
	styleUrl: './app.component.scss'
})
export class AppComponent {
	title = 'mentoring-first-project';

	readonly headerNavA1 = 'Главная';
	readonly headerNavA3 = 'Каталог';
	readonly headerIineNavButton1 = upperCaseMenuItems[0];
	readonly newPages = newPages;

	menuItems = upperCaseMenuItems;
	aboutCompany = finctionAboutResult;
	isShowCotalog = true;
	isShowBanner = true;
	isUpperCase = true;
	changeMenuText() {
		this.menuItems = upperCaseMenuItems.map(
			item => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
		)
		this.isUpperCase = !this.isUpperCase;
	}
}