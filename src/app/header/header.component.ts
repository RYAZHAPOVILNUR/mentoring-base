import { Component, inject } from "@angular/core"; 
import { CommonModule, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PhoneFormatPipe } from "../pipes/phone-format.pipe";
import { RedDirective } from "../directives/red.directive";
import { MatDialog } from "@angular/material/dialog";
import { AuthComponent } from "../auth/auth.component";
import { UserService } from "../user.service";


const menuItems = ['Catalog', 'Building materials', 'Tools', 'Electrics', 'Interior & clothing']

const upperCaseMenuItems = menuItems.map(
  (item) => {
    return item.toUpperCase();
  }
)

function getMenuItem(name: string) :
string {
  return name;
}

const aboutCompany = getMenuItem('About the company');

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss',
    standalone: true,
    imports: [ 
      NgFor, 
      RouterLink, 
      CommonModule, 
      PhoneFormatPipe, 
      RedDirective,
    ],
})
   
export class HeaderComponent {

  isShowCatalog = true; 
  isUpperCase = true;

  private readonly dialog = inject(MatDialog);
  public readonly userService = inject(UserService);

  phoneNumber: string = '+966 (55) 084-29-29';

  today: Date = new Date();

  changeMenuText(): void {
    this.menuItems = upperCaseMenuItems.map(
    item => this.isUpperCase ? item.toLowerCase () : item.toUpperCase()
    );
    this.isUpperCase = !this.isUpperCase;
  };

  menuItems = upperCaseMenuItems;

  readonly headerItem1 ='Home';
  readonly aboutCompany ='About the company';
  readonly headerItem3 ='Catalog';
  readonly header2Item1 ='Catalog';
  readonly header2Item2 ='Building materials';
  readonly header2Item3 ='Tools';
  readonly header2Item4 ='Electrics';
  readonly header2Item5 ='Interior & clothing';

  public openDialog(): void {
    const dialogRef = this.dialog.open(AuthComponent, {
      width: '400px',
      height: '150px',
    });
  
    dialogRef.afterClosed().subscribe((result: string) => {
      console.log('Результат подписки после закрытия диалога')
      if (result === 'admin') {
        this.userService.logIsAdmin()
      } else if (result === 'user') {
        this.userService.logIsUser()
      } else return undefined;
    });
  }

  public logout() {
    if(confirm('Вы уверены, что хотите выйти?')) {
      console.log('Совершили logout')
      return this.userService.logout()
    } 
    else return false;
  }

}
