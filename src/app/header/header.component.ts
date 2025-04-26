import { Component } from "@angular/core"; 
import { NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';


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
    imports: [ NgIf, NgFor, RouterLink],
        }
    )
   
export class HeaderComponent {

    isShowCatalog = true; 
    isUpperCase = true;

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

}        