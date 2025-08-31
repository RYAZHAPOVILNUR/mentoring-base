import { AsyncPipe, NgIf } from "@angular/common";
import { Component, inject } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { BasketColorDirective } from "@directives/basket-color.directive";
import { CurrentDatePipe } from "@pipes/current-date.pipe";
import { OnlyDigitsPipe } from "@pipes/only-digits.pipe";
import { UserService } from "@services/user.service";
import { AuthComponent } from "app/auth/auth.component";

const getMenuItem = (name: string) => { return name; };

const keepMenuItem: string = ('О компании');

const showMenuItem: string = getMenuItem(keepMenuItem);

const menuItems: string[] = ['Каталог', 'Стройматериалы', 'Инструменты', 'Электрика', 'Интерьер и одежда'];

@Component({
	selector: 'app-header',
	imports: [
		NgIf,
		RouterLink,
		RouterLinkActive,
		CurrentDatePipe,
		OnlyDigitsPipe,
		BasketColorDirective,
		AsyncPipe,
		NgIf
	],
	standalone: true,
	templateUrl: './header.component.html',
	styleUrl: './header.component.scss',
})
export class HeaderComponent {
	public readonly userService = inject(UserService);
	public readonly dialog = inject(MatDialog);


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

	public changeMenuText(): void {
		this.menuItems = this.menuItems.map(
			(item: string) => this.isUpperCase ? item.toLowerCase() : item.toUpperCase()
		);
		this.isUpperCase = !this.isUpperCase;
	}
	public openDialog(): void {
		const dialogRef = this.dialog.open(AuthComponent, {
			width: '400px',
			height: '250px',
			data: {
				title: 'Авторизация',
				message: 'Пожалуйста, войдите в систему.'
			}
		});

		dialogRef.afterClosed().subscribe((result: string) => {
			if (result === 'admin') {
				this.userService.loginAsAdmin();
			} else if (result === 'user') {
				this.userService.loginAsUser();
			} else return undefined
		});
	}

	constructor(
		private router: Router
	) { }

	public logout(): void {
		if (confirm('Вы уверены, что хотите выйти из системы?')) {
			this.userService.logout();
			this.router.navigate(['/home']);
		}
	}
}