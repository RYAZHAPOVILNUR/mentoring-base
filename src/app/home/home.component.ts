import { NgFor, NgIf } from "@angular/common";
import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";

const newPages = [5, 4, 3, 2, 1]

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
    standalone: true,
    imports: [ RouterOutlet, NgIf, NgFor ],
})


export class HomeComponent {

    isShowImg = true;

    readonly newPages = newPages;
    
}

