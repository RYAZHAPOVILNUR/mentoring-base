import { NgFor, NgIf, CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { ColorDirective } from "../directives/color.directive";
import { MatDialog } from "@angular/material/dialog";
import { AuthComponent } from "../auth/auth.component";
import { UserService } from "../user.service";

const menuItems = ['Каталог', 'Стройматериалы', 'Интрументы', 'Электрика', 'Интерьер и одежда'];

const upperCaseMenuItems = menuItems.map(
	(item) => {
		return item.toUpperCase();
	}
)

@Component ({
	selector: 'app-header',
	standalone: true,
	imports: [NgIf, NgFor, RouterLink, CommonModule, ColorDirective],
	templateUrl: 'header.component.html',
	styleUrl: '../app.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush
})

export class headerComponent {
	private readonly dialog = inject(MatDialog)
	private readonly userService = inject(UserService)
	
	today: Date = new Date();
	
	readonly headerItem1 = 'Главная';
	
	readonly headerItem2 = 'О комапании';
	
	readonly headerItem3 = 'Каталог';
	
	readonly topBarItem1 = 'Каталог';
	
	readonly topBarItem2 = 'Стройматериалы';
	
	readonly topBarItem3 = 'Интрументы';
	
	readonly topBarItem4 = 'Электрика';
	
	readonly topBarItem5 = 'Интерьер и одежда';
	
	readonly header2Item1 = upperCaseMenuItems[0];
	
	isShowCatalog = true;
	
	isShowAboutCompanmy = true;
	
	isShowImage = true;
	
	menuItems = upperCaseMenuItems;
	
	isUpperCase = true;
	
	changeMenuText() {
		this.menuItems = upperCaseMenuItems.map(
			item => this.isUpperCase ? item.toLowerCase() : item.toUpperCase() 
		)
		
		this.isUpperCase = !this.isUpperCase
	}
	
	public openDialog(): void {
		const dialogRef = this.dialog.open(AuthComponent, {
			width: '300px',
			height: '200px',
		});
	
		dialogRef.afterClosed().subscribe((result: string) => {
			if (result === 'admin') {
				this.userService.loginAsAdmin()
			} else if (result === 'user') {
				this.userService.loginAsUser()
			} else return undefined;
		
		});
	}
	
	public logout(): void {
		this.userService.logout()
	}
}