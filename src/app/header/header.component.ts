import { NgIf } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { BasketColorDirective } from "@directives/basket-color.directive";
import { CurrentDatePipe } from "@pipes/current-date.pipe";
import { OnlyDigitsPipe } from "@pipes/only-digits.pipe";

const getMenuItem = (name: string) => { return name; };

const keepMenuItem: string = ('О компании');

const showMenuItem: string = getMenuItem(keepMenuItem);

const menuItems: string[] = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];

@Component({
	selector: 'app-header',
	imports: [NgIf, RouterLink, RouterLinkActive, CurrentDatePipe, OnlyDigitsPipe, BasketColorDirective],
	standalone: true,
	templateUrl: './header.component.html',
	styleUrl: './header.component.scss',
})
export class HeaderComponent {

	isUpperCase: boolean = false;

	isShowCatalog: boolean = true;

	readonly headeritem1: string = 'Главная';

	readonly aboutCompany: string = showMenuItem;

	readonly headeritem2: string = 'О компании';

	readonly headeritem3: string = 'Каталог';

	header2item1: string = 'Каталог';

	header2item2: string = 'Стройматериалы';

	header2item3: string = 'Инструменты';

	header2item4: string = 'Электрика';

	header2item5: string = 'Интерьер и одежда';


	menuItems: string[] = menuItems;

	changeMenuText(): void {
		this.menuItems = this.menuItems.map(
			(item: string) => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
		);
		this.isUpperCase = !this.isUpperCase;
	}
}